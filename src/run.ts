import fs from 'node:fs'
import path from 'node:path'
import type { AnalysisRun } from './analyzer.js'
import { analyzeCorpus, defaultCacheRoot, EngineLog, isConfigFileUri } from './analyzer.js'
import type { Baseline } from './baseline.js'
import { buildBaseline, loadBaseline, writeBaseline } from './baseline.js'
import type { Comparison } from './compare.js'
import { compareToBaseline } from './compare.js'
import type { Coverage } from './coverage.js'
import {
	buildCoverage,
	formatUnanalyzedCounts,
	formatUnanalyzedFiles,
	UNANALYZED_REASONS,
} from './coverage.js'
import type { Finding } from './diagnostics.js'
import { countBySeverity, escapeMessage, formatFinding, toFindings } from './diagnostics.js'
import type { Fingerprinted } from './fingerprint.js'
import { fingerprintAll } from './fingerprint.js'
import type { Inputs } from './inputs.js'
import type { Outcome } from './outcome.js'
import { decideOutcome } from './outcome.js'
import type { Annotation, Reporter, SummaryRow } from './reporter.js'
import { severityName } from './severity.js'

/** How many engine error lines are quoted before the rest are summarized as a count. */
const MAX_QUOTED_ENGINE_ERRORS = 5

/**
 * How many unanalyzed URIs the step log names. The listing is there to identify a handful of
 * unexpected files; a run that analyzed nothing would otherwise print the entire corpus.
 */
const MAX_LOGGED_UNANALYZED_URIS = 50

/**
 * How many unanalyzed URIs reach the JSON report. Far higher than the log's limit, because the
 * report is read by tools rather than scrolled, but still bounded: the file is an artifact somebody
 * downloads.
 */
const MAX_REPORTED_UNANALYZED_URIS = 1000

export async function run(
	inputs: Inputs,
	reporter: Reporter,
	env: NodeJS.ProcessEnv,
): Promise<Outcome> {
	const problems: string[] = []
	const notes: string[] = []

	reporter.log(`tsb-spyglass-linter ${__ACTION_VERSION__} (engine ${__ENGINE_SHA__})`)
	reporter.log(`mode: ${inputs.mode}`)
	reporter.log(`project root: ${inputs.projectRoot}`)
	// Echoed because it is the one input with an implicit value, and a run that fetched vanilla
	// data into an unexpected directory is otherwise only visible as an unexplained slow start.
	reporter.log(`cache root: ${inputs.cacheRoot ?? `${defaultCacheRoot()} (platform default)`}`)

	const log = new EngineLog()
	let analysis: AnalysisRun | undefined
	try {
		analysis = await analyzeCorpus({
			projectRoot: inputs.projectRoot,
			cacheRoot: inputs.cacheRoot,
			log,
			onProgress: (done, total, phase) => {
				if (done % 500 === 0 || done === total) {
					reporter.progress(phase, done, total)
				}
			},
		})
	} catch (e) {
		problems.push(`the engine threw before the analysis finished: ${describe(e)}`)
	}

	// Failures the engine considers recoverable only ever surface here. The most consequential is
	// a dependency that could not be fetched: the vanilla data download is caught, logged, and
	// stepped over, and the run then checks the corpus against an empty world — few diagnostics,
	// all of them meaningless. Treating an error-level line as an infrastructure problem is the
	// only way to keep that from passing as a clean run.
	problems.push(...engineErrorProblems(log.blockingErrorCount, log.blockingErrors))
	if (log.cacheErrorCount > 0) {
		// Reported, not failed: these happen after the diagnostics are published, so they cost the
		// next run its warm cache and nothing else.
		notes.push(
			`The engine could not save its cache (${log.cacheErrorCount} error(s)); the analysis `
				+ `itself completed. First: ${firstLine(log.cacheErrors[0] ?? '')}`,
		)
	}

	if (!analysis) {
		return finish({
			reporter,
			inputs,
			env,
			analysis: undefined,
			coverage: undefined,
			findings: [],
			comparison: emptyComparison(),
			problems,
			notes,
		})
	}

	if (analysis.result.cancelled) {
		problems.push('the analysis was cancelled, so only part of the corpus was checked')
	}

	const { findings, externalDiagnostics } = toFindings(analysis)
	const severities = countBySeverity(findings)
	const unanalyzedFiles = analysis.result.totalFiles - analysis.result.analyzedFiles
	const checkerFailedFiles = analysis.documents.filter((d) => d.checkOutcome === 'failed').length
	const coverage = buildCoverage({
		corpusFiles: analysis.corpusFiles,
		analyzePublishes: analysis.analyzePublishes,
		isConfigFile: isConfigFileUri,
		totalFiles: analysis.result.totalFiles,
		analyzedFiles: analysis.result.analyzedFiles,
	})
	// An unanalyzed file is reported and passed; a breakdown that disagrees with the engine is not.
	// The two are different claims: the first says a file went unchecked and names it, the second
	// says this action can no longer tell which files went unchecked — and it reaches that state by
	// the engine submodule moving underneath a classification derived from its source. Failing here
	// makes an engine bump ask for the follow-up it needs, instead of leaving a listing that reads
	// as authoritative while quietly no longer being one. Raised before the baseline candidate is
	// written, so a run in that mode produces nothing from a corpus it cannot describe.
	problems.push(...coverage.discrepancies)

	reporter.log('')
	reporter.log(`diagnostics (${findings.length}):`)
	for (const finding of findings) {
		reporter.log(formatFinding(finding))
	}

	const errors = findings.filter((f) => f.severity === 1)
	const fingerprinted = fingerprintAll(errors, inputs.projectRoot)

	const baseline = resolveBaseline(inputs, problems, notes)
	const comparison = compareToBaseline(fingerprinted, baseline)

	problems.push(
		...corpusSizeProblems(analysis.result, baseline, inputs.allowCorpusShrink, notes),
	)
	if (checkerFailedFiles > 0) {
		notes.push(
			`${checkerFailedFiles} file(s) had a checker failure; their diagnostics are partial and `
				+ 'were not recorded in a baseline candidate.',
		)
	}
	// Independent of the allowance, and that is the point of it. The allowance is a single number
	// that a configuration file already consumes on most corpora, so a file that went unchecked for
	// any other reason fits inside it without being mentioned anywhere. This note is what makes the
	// remainder visible while the verdict stays unchanged.
	const unexpectedUnanalyzed = coverage.unanalyzed.filter((file) => file.reason !== 'config-file')
	if (unexpectedUnanalyzed.length > 0) {
		notes.push(
			`${unexpectedUnanalyzed.length} file(s) were not analyzed for a reason other than being a `
				+ 'configuration file; some or all of their diagnostics are missing from this report — '
				+ 'a file whose checker threw published a subset of its own, and one that was never '
				+ 'checked published none. The full breakdown, configuration file included, is '
				+ `${formatUnanalyzedCounts(coverage.counts)}. The step log names up to `
				+ `${MAX_LOGGED_UNANALYZED_URIS} of them, and the JSON report up to `
				+ `${MAX_REPORTED_UNANALYZED_URIS}.`,
		)
	}
	if (externalDiagnostics > 0) {
		notes.push(
			`${externalDiagnostics} diagnostic(s) were reported against files outside the corpus `
				+ '(vanilla data or a dependency) and are not part of this report.',
		)
	}

	emitAnnotations(reporter, inputs, env, findings, comparison)

	if (inputs.mode === 'write-baseline-candidate') {
		writeCandidate({ inputs, analysis, fingerprinted, problems, notes })
	}

	reporter.log('')
	reporter.log(
		`analyzed ${analysis.result.analyzedFiles}/${analysis.result.totalFiles} files `
			+ `(${unanalyzedFiles} not analyzed), cancelled=${analysis.result.cancelled}`,
	)
	// Printed whenever anything went unanalyzed, including the single configuration file that is
	// the normal case: the count on the line above has no other explanation attached to it, and
	// "1 not analyzed" is exactly the reading this breakdown exists to replace.
	if (coverage.unanalyzed.length > 0) {
		reporter.log(`not analyzed by reason (${formatUnanalyzedCounts(coverage.counts)}):`)
		for (const line of formatUnanalyzedFiles(coverage.unanalyzed, MAX_LOGGED_UNANALYZED_URIS)) {
			reporter.log(line)
		}
	}
	reporter.log(
		`errors ${severities[1]} (new ${comparison.newCount}, known ${comparison.knownCount}), `
			+ `warnings ${severities[2]}, information ${severities[3]}, hints ${severities[4]}`,
	)

	return finish({
		reporter,
		inputs,
		env,
		analysis,
		coverage,
		findings,
		comparison,
		problems,
		notes,
	})
}

interface FinishOptions {
	reporter: Reporter
	inputs: Inputs
	env: NodeJS.ProcessEnv
	analysis: AnalysisRun | undefined
	/** Undefined when there was no analysis to break down. */
	coverage: Coverage | undefined
	findings: readonly Finding[]
	comparison: Comparison
	problems: readonly string[]
	notes: readonly string[]
}

/**
 * Writes every output, then decides. The order matters: a failure raised before the report is
 * written leaves whoever has to fix it with a red run and no diagnostics.
 */
async function finish(options: FinishOptions): Promise<Outcome> {
	const { reporter, inputs, env, analysis, coverage, findings, comparison } = options
	const severities = countBySeverity(findings)
	const totalFiles = analysis?.result.totalFiles ?? 0
	const analyzedFiles = analysis?.result.analyzedFiles ?? 0
	const unanalyzedFiles = totalFiles - analyzedFiles
	const durationMs = analysis?.timings.totalMs ?? 0

	const outcome = decideOutcome({
		mode: inputs.mode,
		newErrors: comparison.newCount,
		infrastructureProblems: options.problems,
	})

	const notes = [...options.notes]
	for (const stale of comparison.stale) {
		notes.push(
			`Stale baseline entry (${stale.missing} occurrence(s) no longer reported): `
				+ `${stale.entry.path} — ${escapeMessage(stale.entry.message)}`,
		)
	}
	if (outcome.kind === 'infrastructure-failure') {
		notes.push(`**Infrastructure failure.** ${outcome.message}`)
	} else if (outcome.kind === 'diagnostic-failure') {
		notes.push(`**Failed.** ${outcome.message}`)
	}

	// Counts only. The summary has a 1 MiB budget, and a corpus that reports hundreds of
	// diagnostics would blow through it; the full listing is in the step log.
	const rows: SummaryRow[] = [
		{ label: 'Errors', value: String(severities[1]) },
		{ label: 'New errors', value: String(comparison.newCount) },
		{ label: 'Known errors', value: String(comparison.knownCount) },
		{ label: 'Stale baseline entries', value: String(comparison.staleEntryCount) },
		{ label: 'Warnings', value: String(severities[2]) },
		{ label: 'Information', value: String(severities[3]) },
		{ label: 'Hints', value: String(severities[4]) },
		{ label: 'Files analyzed', value: `${analyzedFiles} / ${totalFiles}` },
		{ label: 'Files not analyzed', value: String(unanalyzedFiles) },
		// The count above split by reason: four rows regardless of corpus size, and the whole of
		// what the summary says about the subject. The URIs stay in the step log and the JSON
		// report, where there is no 1 MiB budget to spend on them.
		...(coverage
			? UNANALYZED_REASONS.map((reason) => ({
				label: `Not analyzed: ${reason}`,
				value: String(coverage.counts[reason]),
			}))
			: []),
		{ label: 'Duration', value: `${(durationMs / 1000).toFixed(1)} s` },
		{ label: 'Engine', value: __ENGINE_SHA__ },
	]
	// Each piece is attempted independently: a runner that cannot take one of them must not cost
	// the run the others, and least of all the diagnostics somebody has to act on. What it must
	// also not do is pass — an output another job branches on that never got written is a wrong
	// answer delivered silently — so the failures are collected and folded into the verdict.
	//
	// The JSON report is written last, and with the verdict those attempts produced. Written
	// first, it would state `success` for a run that then failed to publish its outputs and went
	// red, and a `continue-on-error` step reading the file would act on the wrong answer. Last, the
	// only outcome it cannot describe is the failure to write itself — and then there is no file
	// to mislead anyone.
	const emissionFailures: string[] = []
	const withFailures = (failures: readonly string[]): Outcome =>
		failures.length === 0 ? outcome : decideOutcome({
			mode: inputs.mode,
			newErrors: comparison.newCount,
			infrastructureProblems: [...options.problems, ...failures],
		})

	await attemptAsync(reporter, emissionFailures, 'write the job summary', () =>
		reporter.writeSummary({ heading: 'Spyglass analysis', rows, notes }))
	attempt(reporter, emissionFailures, 'publish the action outputs', () => {
		reporter.setOutput('new-errors', String(comparison.newCount))
		reporter.setOutput('known-errors', String(comparison.knownCount))
		reporter.setOutput('stale-baseline-entries', String(comparison.staleEntryCount))
		reporter.setOutput('warnings', String(severities[2]))
		reporter.setOutput('information', String(severities[3]))
		reporter.setOutput('analyzed-files', String(analyzedFiles))
		reporter.setOutput('total-files', String(totalFiles))
		reporter.setOutput('unanalyzed-files', String(unanalyzedFiles))
		reporter.setOutput('duration-ms', String(durationMs))
	})

	if (inputs.jsonReportPath) {
		const outcomeSoFar = withFailures(emissionFailures)
		attempt(reporter, emissionFailures, 'write the JSON report', () =>
			writeJsonReport(options, outcomeSoFar, emissionFailures))
	}

	// Re-decided rather than patched: an emission failure is an infrastructure problem like any
	// other, and running it through the same table keeps one place deciding what a failure means.
	const finalOutcome = withFailures(emissionFailures)
	if (finalOutcome.kind !== 'success') {
		reporter.fail(finalOutcome.message)
	}
	return finalOutcome
}

function attempt(
	reporter: Reporter,
	failures: string[],
	what: string,
	action: () => void,
): void {
	try {
		action()
	} catch (e) {
		const message = `could not ${what}: ${describe(e)}`
		failures.push(message)
		reporter.log(message)
	}
}

async function attemptAsync(
	reporter: Reporter,
	failures: string[],
	what: string,
	action: () => Promise<void>,
): Promise<void> {
	try {
		await action()
	} catch (e) {
		const message = `could not ${what}: ${describe(e)}`
		failures.push(message)
		reporter.log(message)
	}
}

/**
 * How much of the previously analyzed corpus has to still be there. A pack legitimately loses
 * files, but losing half of them between two runs is far more likely to be a broken analysis than
 * a deliberate deletion — and a run that stopped seeing files reports fewer errors, not more, so
 * nothing else in this action would notice.
 */
const MIN_RETAINED_CORPUS_FRACTION = 0.5

/**
 * Decides whether the analysis covered enough of the corpus for its silence to mean anything.
 *
 * `analyzedFiles === 0` is checked on its own, unconditionally, and not through the difference
 * `totalFiles - analyzedFiles`: when the corpus walk itself comes back empty both numbers are
 * zero, the difference is zero too, and every threshold expressed as a difference passes. That is
 * not hypothetical — omitting the `FileWatcher` from `ready()` produces exactly that state, with
 * `cancelled: false` and no diagnostics, which is indistinguishable from a clean corpus unless the
 * count itself is the thing being checked.
 */
function corpusSizeProblems(
	result: AnalysisRun['result'],
	baseline: Baseline | undefined,
	allowShrink: boolean,
	notes: string[],
): string[] {
	if (result.analyzedFiles === 0) {
		// Not waivable by `allow-corpus-shrink`: that input says how much smaller a corpus may
		// legitimately get, and no corpus legitimately gets to nothing.
		return [
			`no files were analyzed (the corpus walk found ${result.totalFiles}); the project root `
				+ 'may be wrong, the files may all be excluded, or the analysis may not have run at '
				+ 'all — a run that checked nothing cannot report that nothing is wrong',
		]
	}

	const problems: string[] = []
	if (!baseline) {
		return problems
	}

	// Both comparisons below are against numbers the baseline recorded, and both are waived
	// together. Waiving only one would leave the other as a trap of the same shape: a failure whose
	// advice is to regenerate the baseline, in a mode where regenerating hits the same check and
	// produces nothing. The waiver is an input rather than something candidate mode implies, so
	// that a broken run in that mode still fails by default instead of quietly writing the baseline
	// that legitimizes it.
	const waive = (message: string, advice: string) => {
		if (allowShrink) {
			notes.push(`${message}; accepted because allow-corpus-shrink is set.`)
		} else {
			problems.push(`${message}; ${advice}`)
		}
	}

	const unanalyzedFiles = result.totalFiles - result.analyzedFiles
	if (unanalyzedFiles > baseline.corpus.unanalyzedFilesAllowance) {
		waive(
			`${unanalyzedFiles} files were not analyzed, but the baseline allows only `
				+ `${baseline.corpus.unanalyzedFilesAllowance}; errors in the missing files cannot `
				+ 'be reported',
			REGENERATION_ADVICE,
		)
	}

	const recorded = baseline.corpus.analyzedFiles
	if (result.analyzedFiles < recorded * MIN_RETAINED_CORPUS_FRACTION) {
		waive(
			`only ${result.analyzedFiles} files were analyzed, against ${recorded} when the `
				+ 'baseline was recorded',
			REGENERATION_ADVICE,
		)
	}
	return problems
}

const REGENERATION_ADVICE =
	'if the corpus really did change that much, re-run with mode: write-baseline-candidate and '
	+ 'allow-corpus-shrink: true, review the candidate, and adopt it as the baseline'

function resolveBaseline(
	inputs: Inputs,
	problems: string[],
	notes: string[],
): Baseline | undefined {
	const load = loadBaseline(inputs.baselinePath)
	const required = inputs.mode === 'check'
	switch (load.kind) {
		case 'ok':
			notes.push(
				`Baseline: ${load.baseline.entries.length} entries from ${inputs.baselinePath}.`,
			)
			if (load.baseline.engineSha !== '' && load.baseline.engineSha !== __ENGINE_SHA__) {
				// Not a reason to discard the file: an engine bump changes a handful of messages
				// at most, and invalidating every entry would report the whole corpus as new.
				notes.push(
					`Baseline was recorded with engine ${load.baseline.engineSha}; this run uses `
						+ `${__ENGINE_SHA__}.`,
				)
			}
			return load.baseline
		case 'missing':
			if (required) {
				problems.push(
					`no baseline at ${inputs.baselinePath}; generate one with `
						+ 'mode: write-baseline-candidate',
				)
			} else {
				notes.push(`No baseline at ${inputs.baselinePath}; every error counts as new.`)
			}
			return undefined
		case 'invalid':
			// In the modes whose job is to produce a replacement, a broken file is something to
			// report, not something to stop for.
			if (required) {
				problems.push(`the baseline at ${inputs.baselinePath} ${load.reason}`)
			} else {
				notes.push(`Baseline at ${inputs.baselinePath} ${load.reason}; ignoring it.`)
			}
			return undefined
	}
}

function emitAnnotations(
	reporter: Reporter,
	inputs: Inputs,
	env: NodeJS.ProcessEnv,
	findings: readonly Finding[],
	comparison: Comparison,
): void {
	// GitHub resolves annotation paths against the workspace, which is not necessarily the corpus
	// root: a pack can live in a subdirectory of the repository.
	const workspace = env['GITHUB_WORKSPACE'] ?? process.cwd()
	const toWorkspacePath = (relative: string) =>
		path.relative(workspace, path.join(inputs.projectRoot, relative)).split(path.sep).join('/')

	const state = new Map<Finding, 'new' | 'known'>()
	for (const error of comparison.errors) {
		state.set(error.finding, error.state)
	}

	for (const finding of findings) {
		// Information and hints are deliberately not annotated. One corpus reports 777 of them,
		// and GitHub renders every annotation in the pull request UI: the signal would be buried.
		// They stay in the step log and in the JSON report.
		const level = finding.severity === 1
			? (state.get(finding) === 'known' ? 'notice' : 'error')
			: finding.severity === 2
			? 'warning'
			: undefined
		if (level === undefined) {
			continue
		}
		const annotation: Annotation = {
			level,
			message: escapeMessage(finding.message),
			file: toWorkspacePath(finding.path),
			line: finding.startLine + 1,
			column: finding.startColumn + 1,
			endLine: finding.endLine + 1,
			endColumn: finding.endColumn + 1,
			title: finding.rule ?? (level === 'notice' ? 'Known error' : undefined),
		}
		reporter.annotate(annotation)
	}
}

interface WriteCandidateOptions {
	inputs: Inputs
	analysis: AnalysisRun
	fingerprinted: readonly Fingerprinted[]
	/** Appended to when the candidate cannot be produced, which fails the run. */
	problems: string[]
	notes: string[]
}

function writeCandidate(options: WriteCandidateOptions): void {
	const { inputs, analysis, fingerprinted, problems, notes } = options
	if (problems.length > 0) {
		notes.push('No candidate was written: the run did not produce a usable result.')
		return
	}

	// A file whose checker threw published a subset of its diagnostics. Recording that subset
	// would mark the errors it did report as acceptable while permanently hiding the rest.
	const recordable = fingerprinted.filter((f) => f.finding.checkOutcome !== 'failed')
	const baseline = buildBaseline({
		errors: recordable,
		totalFiles: analysis.result.totalFiles,
		analyzedFiles: analysis.result.analyzedFiles,
		engineSha: __ENGINE_SHA__,
		now: new Date(),
	})
	try {
		writeBaseline(inputs.candidatePath, baseline)
		notes.push(
			`Wrote ${baseline.entries.length} entries to ${inputs.candidatePath}. Review it and `
				+ `move it to ${inputs.baselinePath} to adopt it.`,
		)
	} catch (e) {
		// The only product this mode has. A green run with no candidate on disk reads as "the
		// candidate is ready" to whoever asked for it, and the next step is to commit a file that
		// is not there — or, worse, an older one that is.
		problems.push(`the baseline candidate could not be written to ${inputs.candidatePath}: `
			+ describe(e))
	}
}

function writeJsonReport(
	options: FinishOptions,
	outcome: Outcome,
	emissionFailures: readonly string[],
): void {
	const { inputs, analysis, coverage, findings, comparison } = options
	if (!inputs.jsonReportPath) {
		return
	}
	const state = new Map<Finding, 'new' | 'known'>()
	for (const error of comparison.errors) {
		state.set(error.finding, error.state)
	}
	const severities = countBySeverity(findings)

	const report = {
		action: { version: __ACTION_VERSION__, engineSha: __ENGINE_SHA__ },
		mode: inputs.mode,
		projectRoot: inputs.projectRoot,
		generatedAt: new Date().toISOString(),
		outcome: { kind: outcome.kind, message: outcome.kind === 'success' ? '' : outcome.message },
		problems: [...options.problems, ...emissionFailures],
		result: {
			analyzedFiles: analysis?.result.analyzedFiles ?? 0,
			totalFiles: analysis?.result.totalFiles ?? 0,
			unanalyzedFiles: (analysis?.result.totalFiles ?? 0)
				- (analysis?.result.analyzedFiles ?? 0),
			cancelled: analysis?.result.cancelled ?? false,
			publishedUris: analysis?.publishedUris ?? 0,
			events: analysis?.events ?? 0,
		},
		// `null` rather than an empty breakdown when there was no analysis: zero unanalyzed files
		// and no idea how many there were are different answers, and a reader that cannot tell them
		// apart would report a run that never started as fully covered.
		coverage: coverage
			? {
				reconciled: coverage.reconciled,
				discrepancies: coverage.discrepancies,
				analyzed: coverage.analyzed,
				counts: coverage.counts,
				unanalyzed: coverage.unanalyzed.slice(0, MAX_REPORTED_UNANALYZED_URIS),
				// Named rather than left to be inferred from a truncated array, which is the kind of
				// silent shortfall this report exists to avoid.
				unanalyzedOmitted: Math.max(
					0,
					coverage.unanalyzed.length - MAX_REPORTED_UNANALYZED_URIS,
				),
			}
			: null,
		timings: analysis?.timings ?? { initMs: 0, readyMs: 0, analyzeMs: 0, totalMs: 0 },
		counts: {
			errors: severities[1],
			warnings: severities[2],
			information: severities[3],
			hints: severities[4],
			newErrors: comparison.newCount,
			knownErrors: comparison.knownCount,
			staleEntries: comparison.staleEntryCount,
			staleOccurrences: comparison.staleOccurrenceCount,
		},
		// One-based, matching what the log and the annotations show.
		diagnostics: findings.map((finding) => ({
			path: finding.path,
			line: finding.startLine + 1,
			column: finding.startColumn + 1,
			endLine: finding.endLine + 1,
			endColumn: finding.endColumn + 1,
			severity: severityName(finding.severity),
			message: finding.message,
			rule: finding.rule ?? null,
			source: finding.source ?? null,
			checkOutcome: finding.checkOutcome,
			state: state.get(finding) ?? null,
		})),
		stale: comparison.stale.map((s) => ({
			path: s.entry.path,
			message: s.entry.message,
			missing: s.missing,
		})),
	}

	fs.mkdirSync(path.dirname(inputs.jsonReportPath), { recursive: true })
	fs.writeFileSync(inputs.jsonReportPath, JSON.stringify(report, undefined, '\t') + '\n')
}

/**
 * @param count Every error the engine reported. Drives the decision, so that an error arriving
 * after the log stopped retaining text still fails the run.
 * @param retained The subset whose text is available to quote.
 */
function engineErrorProblems(count: number, retained: readonly string[]): string[] {
	if (count === 0) {
		return []
	}
	const quoted = retained.slice(0, MAX_QUOTED_ENGINE_ERRORS).map(firstLine)
	if (count > quoted.length) {
		quoted.push(`and ${count - quoted.length} more`)
	}
	return [`the engine reported ${count} error(s): ${quoted.join(' | ')}`]
}

function firstLine(text: string): string {
	const line = text.split('\n', 1)[0] ?? ''
	return line.length > 300 ? `${line.slice(0, 300)}…` : line
}

function emptyComparison(): Comparison {
	return {
		errors: [],
		newCount: 0,
		knownCount: 0,
		stale: [],
		staleEntryCount: 0,
		staleOccurrenceCount: 0,
	}
}

function describe(e: unknown): string {
	return e instanceof Error ? (e.stack ?? e.message) : String(e)
}
