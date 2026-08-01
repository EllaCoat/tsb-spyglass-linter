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
/**
 * Messages the engine logs when writing its cache out did not work.
 *
 * These are the one class of error-level line that does not compromise the analysis. The cache is
 * saved at the end of `analyzeProject`, after every diagnostic has been published, and the engine
 * says so where it catches the failure: "The analysis itself succeeded and its diagnostics are
 * already published, so a failed save is reported to the log alone"
 * (`core/src/service/Project.ts`). A full disk or a read-only cache directory would otherwise fail
 * a run whose results are complete and correct.
 *
 * Matching on message text is the only signal available — the logger receives no structured
 * category — so the list is anchored to the engine's own wording and everything it does not match
 * stays fatal. If the engine rewords a message, a benign cache failure starts failing runs: loud
 * and fixable, which is the direction this has to err in.
 */
const CACHE_PERSISTENCE_MARKERS = [
	// `Project#close`, `Project#analyzeProject`, and the `[${origin}] Failed saving cache` variant.
	'Failed saving cache',
	'[Project#cache-autosave]',
	// `CacheService#save`, both the write itself and its temp-file cleanup.
	'[CacheService#save]',
]

function isCachePersistenceFailure(text: string): boolean {
	return CACHE_PERSISTENCE_MARKERS.some((marker) => text.includes(marker))
}

export class EngineLog {
	readonly entries: EngineLogEntry[] = []

	/** Bounded so that a pathological run cannot exhaust memory through the log alone. */
	readonly #entryLimit = 20000
	/** Error texts are kept separately, and far fewer are needed: they are quoted, not browsed. */
	readonly #errorTextLimit = 100
	readonly #blockingErrorTexts: string[] = []
	readonly #cacheErrorTexts: string[] = []
	#blockingErrorCount = 0
	#cacheErrorCount = 0

	readonly logger: core.Logger = {
		error: (data: unknown, ...args: unknown[]) => this.#push('error', data, args),
		info: (data: unknown, ...args: unknown[]) => this.#push('info', data, args),
		log: (data: unknown, ...args: unknown[]) => this.#push('log', data, args),
		warn: (data: unknown, ...args: unknown[]) => this.#push('warn', data, args),
	}

	/** Errors that make the run's results untrustworthy, whether or not their text was retained. */
	get blockingErrorCount(): number {
		return this.#blockingErrorCount
	}

	/** The retained blocking error texts, for quoting in the report. */
	get blockingErrors(): readonly string[] {
		return this.#blockingErrorTexts
	}

	/** Errors that only cost the next run its warm cache. */
	get cacheErrorCount(): number {
		return this.#cacheErrorCount
	}

	get cacheErrors(): readonly string[] {
		return this.#cacheErrorTexts
	}

	#push(level: LogLevel, data: unknown, args: readonly unknown[]): void {
		const overEntryLimit = this.entries.length >= this.#entryLimit
		if (level !== 'error') {
			if (!overEntryLimit) {
				this.entries.push({ level, text: [data, ...args].map(format).join(' ') })
			}
			return
		}

		// Errors are formatted and counted before any cap can apply. One that arrives past a limit
		// is still an error, and deciding the run's fate from a truncated log would let a chatty
		// run — exactly the kind that is going wrong — report a clean result.
		const text = [data, ...args].map(format).join(' ')
		const texts = isCachePersistenceFailure(text) ? this.#cacheErrorTexts : this.#blockingErrorTexts
		if (texts === this.#cacheErrorTexts) {
			this.#cacheErrorCount += 1
		} else {
			this.#blockingErrorCount += 1
		}
		if (texts.length < this.#errorTextLimit) {
			texts.push(text)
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
	/**
	 * The file list the analysis walked, rebuilt here because the engine reports only its length.
	 * Empty when the analysis never got as far as listing it.
	 */
	corpusFiles: readonly string[]
	/** The last outcome each URI published while `analyzeProject()` was running. */
	analyzePublishes: ReadonlyMap<string, PublishedDocument['checkOutcome']>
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
	/**
	 * The same thing narrowed to the analysis pass, and the only record a coverage decision may
	 * read.
	 *
	 * `byUri` cannot answer "was this file published by the analysis", because it starts collecting
	 * before `ready()` for the reason given below. A file the analysis never reached keeps whatever
	 * `ready()` staged for it, and reading that as a publish makes an unanalyzed file invisible —
	 * the one thing the coverage breakdown exists to prevent. Both records are kept because they
	 * answer different questions: `byUri` is asked for diagnostics, this one for coverage.
	 */
	const analyzePublishes = new Map<string, PublishedDocument['checkOutcome']>()
	let collecting = false
	let analyzing = false
	let events = 0

	service.project.on('documentErrored', ({ errors, uri, checkOutcome }) => {
		if (!collecting) {
			return
		}
		if (analyzing) {
			analyzePublishes.set(uri, checkOutcome)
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
	let corpusFiles: readonly string[] = []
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
		// Listed after `ready()`, which is what populates the watched files, and before the
		// analysis, which is where the engine lists the same files for itself. Nothing runs in
		// between, so the two lists are the same list — and `buildCoverage` compares their lengths
		// rather than trusting that.
		corpusFiles = listCorpusFiles(service.project)
		analyzing = true
		result = await service.project.analyzeProject(analyzeOptions)
		analyzeMs = Date.now() - tAnalyze
	} finally {
		// Cleared before the teardown below, and on the throwing path too: a publish made while the
		// project is closing belongs to neither record, and one reaching `analyzePublishes` would
		// restate a file's outcome after the analysis that produced it has ended.
		analyzing = false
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
		corpusFiles,
		analyzePublishes,
	}
}

/**
 * The files `analyzeProject()` is about to walk.
 *
 * A transcription of the engine's own expression (`Project#analyzeProject`), down to the sort,
 * because the engine returns that list's length and never the list. Every API it touches is public,
 * so the corpus is described twice rather than the engine being changed to hand its list over — and
 * a run reconciles the two counts before reporting anything derived from this one.
 */
function listCorpusFiles(project: core.Project): string[] {
	return [...new Set(project.getTrackedFiles().map((uri) => project.normalizeUri(uri)))]
		.filter((uri) =>
			project.projectRoots.some((root) => core.fileUtil.isSubUriOf(uri, root))
			&& !project.shouldExclude(uri)
		)
		.sort(project.meta.uriSorter)
}

/**
 * Whether a URI is one of the engine's configuration files.
 *
 * Exposed from here so that `coverage.ts` can classify one without importing the engine: that
 * module is loaded directly by its unit tests, where `@spyglassmc/*` does not resolve. The engine
 * declares the method with an explicit `this: void`, so detaching it from the class is supported
 * rather than merely working today.
 */
export const isConfigFileUri: (uri: string) => boolean = core.ConfigService.isConfigFile
