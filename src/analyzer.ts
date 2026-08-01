import * as core from '@spyglassmc/core'
import { getNodeJsExternals } from '@spyglassmc/core/lib/nodejs.js'
import * as je from '@spyglassmc/java-edition'
import * as locales from '@spyglassmc/locales'
import * as mcdoc from '@spyglassmc/mcdoc'
import * as impDoc from '@spyglassmc/tsb-imp-doc'
import envPaths from 'env-paths'
import path from 'node:path'
import url from 'node:url'
import { StaticFileWatcher } from './file-watcher.js'
import type { LspSeverity } from './severity.js'
import { toLspSeverity } from './severity.js'

export type LogLevel = 'error' | 'warn' | 'info' | 'log'

export interface EngineLogEntry {
	level: LogLevel
	text: string
}

/**
 * Collects what the engine logs during a run.
 *
 * The error level is not decoration. Several failures the engine considers recoverable are only
 * ever reported this way — a dependency that could not be fetched is caught inside
 * `Project#ready` and turned into a single `[Project] [getDependencies] Bad dependency` line —
 * and the run then continues against an incomplete world, producing diagnostics that look normal
 * but are not comparable to a healthy run. The caller owns this object so that the log survives an
 * exception thrown out of the analysis.
 */
export class EngineLog {
	readonly entries: EngineLogEntry[] = []

	/** Bounded so that a pathological run cannot exhaust memory through the log alone. */
	readonly #entryLimit = 20000
	/** Error texts are kept separately, and far fewer are needed: they are quoted, not browsed. */
	readonly #errorTextLimit = 100
	readonly #errorTexts: string[] = []
	#errorCount = 0

	readonly logger: core.Logger = {
		error: (data: unknown, ...args: unknown[]) => this.#push('error', data, args),
		info: (data: unknown, ...args: unknown[]) => this.#push('info', data, args),
		log: (data: unknown, ...args: unknown[]) => this.#push('log', data, args),
		warn: (data: unknown, ...args: unknown[]) => this.#push('warn', data, args),
	}

	/** Every error the engine reported, whether or not its text was retained. */
	get errorCount(): number {
		return this.#errorCount
	}

	/** The retained error texts, for quoting in the report. */
	get errors(): readonly string[] {
		return this.#errorTexts
	}

	#push(level: LogLevel, data: unknown, args: readonly unknown[]): void {
		// Counted before anything can be dropped. An error that arrives past a cap is still an
		// error, and deciding the run's fate from a truncated log would mean a chatty run —
		// exactly the kind that is going wrong — could report a clean result.
		if (level === 'error') {
			this.#errorCount += 1
		}
		const overEntryLimit = this.entries.length >= this.#entryLimit
		if (overEntryLimit && (level !== 'error' || this.#errorTexts.length >= this.#errorTextLimit)) {
			return
		}
		const text = [data, ...args].map(format).join(' ')
		if (level === 'error' && this.#errorTexts.length < this.#errorTextLimit) {
			this.#errorTexts.push(text)
		}
		if (!overEntryLimit) {
			this.entries.push({ level, text })
		}
	}
}

function format(value: unknown): string {
	// An `Error` stringifies to "Error: message", dropping the stack, and the engine passes the
	// exception itself as an argument for exactly the cases worth diagnosing.
	if (value instanceof Error) {
		return value.stack ?? `${value.name}: ${value.message}`
	}
	return String(value)
}

export interface RawDiagnostic {
	/** Zero-based, as the engine reports it. */
	posRange: core.PositionRange
	message: string
	severity: LspSeverity
	source: string | undefined
}

export interface PublishedDocument {
	uri: string
	checkOutcome: 'complete' | 'failed' | 'not-run'
	diagnostics: RawDiagnostic[]
}

export interface AnalysisTimings {
	initMs: number
	readyMs: number
	analyzeMs: number
	totalMs: number
}

export interface AnalysisRun {
	projectRootUri: core.RootUriString
	cacheRootUri: core.RootUriString
	documents: PublishedDocument[]
	result: core.AnalyzeProjectResult
	timings: AnalysisTimings
	/** How many URIs published at least once, including the ones that published nothing. */
	publishedUris: number
	/** How many `documentErrored` events were seen; a URI can publish more than once. */
	events: number
}

export interface AnalyzeOptions {
	/** Absolute filesystem path of the directory holding `spyglass.json`. */
	projectRoot: string
	/** Absolute filesystem path of the engine cache, or `undefined` for the platform default. */
	cacheRoot: string | undefined
	log: EngineLog
	onProgress?: (done: number, total: number, phase: 'prepare' | 'analyze') => void
}

/**
 * Mirrors `language-server/src/server.ts`: java-edition first, IMP-Doc second, and the two context
 * objects merged. The order matters — IMP-Doc extends what java-edition registers — so it is
 * spelled out here rather than left to the array order of two separate initializers.
 */
const initializeJavaEditionAndImpDoc: core.AsyncProjectInitializer = async (ctx) => {
	const jeContext = await je.initialize(ctx)
	const impDocContext = await impDoc.initialize(ctx)
	return { ...toRecord(jeContext), ...toRecord(impDocContext) }
}

function toRecord(value: Record<string, string> | void): Record<string, string> {
	return value === undefined ? {} : value
}

export function defaultCacheRoot(): string {
	// The same directory the editor extension uses, so a developer running this locally reuses the
	// vanilla data they already downloaded instead of fetching it again.
	return envPaths('spyglassmc').cache
}

export async function analyzeCorpus(options: AnalyzeOptions): Promise<AnalysisRun> {
	const projectRootUri = core.fileUtil.ensureEndingSlash(
		url.pathToFileURL(path.resolve(options.projectRoot)).toString(),
	)
	const cacheRootUri = core.fileUtil.ensureEndingSlash(
		url.pathToFileURL(options.cacheRoot ?? defaultCacheRoot()).toString(),
	)

	await locales.loadLocale('en')

	const logger = options.log.logger
	const externals = getNodeJsExternals({ cacheRoot: cacheRootUri, logger })
	const service = new core.Service({
		logger,
		profilers: new core.ProfilerFactory(logger, [
			'cache#load',
			'cache#save',
			'project#analyzeProject',
			'project#init',
			'project#ready',
			'project#ready#bind',
		]),
		project: {
			defaultConfig: core.ConfigService.merge(core.VanillaConfig, {}),
			cacheRoot: cacheRootUri,
			externals,
			initializers: [mcdoc.initialize, initializeJavaEditionAndImpDoc],
			projectRoots: [projectRootUri],
		},
	})

	/**
	 * One entry per URI, holding the last event seen for it. A URI publishes more than once during
	 * a run — a bind-only publish from the initial scan, then the checker's result — and only the
	 * final state is that file's outcome.
	 */
	const byUri = new Map<string, PublishedDocument>()
	let collecting = false
	let events = 0

	service.project.on('documentErrored', ({ errors, uri, checkOutcome }) => {
		if (!collecting) {
			return
		}
		events += 1
		byUri.set(uri, {
			uri,
			checkOutcome,
			// `posRange` is already line/character, so no offset-to-position conversion is needed
			// and no second read of the document is required to place a diagnostic.
			diagnostics: errors.map((e) => ({
				posRange: e.posRange,
				message: e.message,
				severity: toLspSeverity(e.severity),
				source: e.source,
			})),
		})
	})

	// Enabled before `ready()` rather than before `analyzeProject()`: `ready()` publishes too, and
	// a diagnostic that only `ready()` reports would otherwise be dropped. `analyzeProject()`
	// republishes every file it walks, so its results overwrite whatever `ready()` staged.
	collecting = true

	const tStart = Date.now()
	let result: core.AnalyzeProjectResult
	let initMs = 0
	let readyMs = 0
	let analyzeMs = 0
	try {
		const tInit = Date.now()
		await service.project.init()
		initMs = Date.now() - tInit

		const watcher = new StaticFileWatcher({
			externals,
			locations: [projectRootUri],
			logger,
			predicate: (uri) => !service.project.shouldExclude(uri),
		})
		const tReady = Date.now()
		await service.project.ready({ projectRootsWatcher: watcher })
		readyMs = Date.now() - tReady

		const tAnalyze = Date.now()
		const analyzeOptions: core.AnalyzeProjectOptions = options.onProgress
			? { onProgress: options.onProgress }
			: {}
		result = await service.project.analyzeProject(analyzeOptions)
		analyzeMs = Date.now() - tAnalyze
	} finally {
		collecting = false
		try {
			await service.project.close()
		} catch (e) {
			// Reported at the warn level on purpose: a close failure must not mask the exception
			// this `finally` is unwinding, and it must not turn an otherwise healthy run into an
			// infrastructure failure, which is what an error-level line would do.
			logger.warn('[analyzeCorpus] Failed to close the project', e)
		}
	}

	return {
		projectRootUri,
		cacheRootUri,
		documents: [...byUri.values()],
		result,
		timings: { initMs, readyMs, analyzeMs, totalMs: Date.now() - tStart },
		publishedUris: byUri.size,
		events,
	}
}
