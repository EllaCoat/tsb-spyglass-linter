import type { PublishedDocument } from './analyzer.js'

/**
 * The completion state a publish carried.
 *
 * Taken from `analyzer.ts` as a type and nothing else, deliberately. That module loads the engine,
 * which is resolved by a bundler plugin rather than by Node, and this module is imported directly
 * by its unit tests; a type-only import is erased before either runtime sees the specifier, while a
 * value import from the same module would make this file unloadable outside the bundle. Everything
 * else here is a plain function over plain data for the same reason.
 */
export type CheckOutcome = PublishedDocument['checkOutcome']

/**
 * Why a file the corpus walk found is missing from `analyzedFiles`.
 *
 * The single number the engine returns folds these together, and they do not mean the same thing at
 * all: one of them is routine and the others say diagnostics are missing. The worst case is the one
 * that motivated this breakdown — a configuration file hiding a checker failure behind "1 file not
 * analyzed", which is what every healthy run of this corpus also reports.
 */
export type UnanalyzedReason =
	/**
	 * A Spyglass configuration file. The engine keeps it in the file list — `shouldExclude` makes
	 * an explicit exception for it — but no language support claims it, so it is read as nothing
	 * and published never. Routine, and absent from projects that have no configuration file.
	 */
	| 'config-file'
	/**
	 * Never published during the analysis. The file could not be read, its preparation threw, or
	 * the run was cancelled before reaching it.
	 */
	| 'never-published'
	/**
	 * The checker threw. Its diagnostics were published but are a subset of the real ones, which
	 * is why the engine refuses to count the file and why a baseline must not record it.
	 */
	| 'checker-failed'
	/** Bound, but no checker result was ever attached to the node. */
	| 'check-not-run'

/**
 * How many URIs a discrepancy about unrecognized outcomes names before the rest become a count.
 * Those files are absent from the breakdown, so this message is the only place they are named.
 */
const MAX_NAMED_UNRECOGNIZED_OUTCOMES = 3

/** Fixed rendering order, so that two runs describe the same corpus in the same words. */
export const UNANALYZED_REASONS: readonly UnanalyzedReason[] = [
	'config-file',
	'never-published',
	'checker-failed',
	'check-not-run',
]

export interface UnanalyzedFile {
	uri: string
	reason: UnanalyzedReason
}

export type UnanalyzedCounts = Record<UnanalyzedReason, number>

export interface CoverageInput {
	/**
	 * The file list the analysis was about to walk, rebuilt with the engine's own expression. Its
	 * order is the order every listing below is produced in.
	 */
	corpusFiles: readonly string[]
	/**
	 * The last outcome each URI published *while `analyzeProject()` was running*.
	 *
	 * Not the run-wide publish record: `ready()` publishes too, and a URI the analysis never
	 * reached keeps the entry that earlier pass left behind. Reading that as "was published" is
	 * how an unanalyzed file becomes invisible, so the map this classification consults is the one
	 * scoped to the analysis itself.
	 */
	analyzePublishes: ReadonlyMap<string, CheckOutcome>
	/** `ConfigService.isConfigFile`, passed in so that this module needs no engine import. */
	isConfigFile: (uri: string) => boolean
	/** `AnalyzeProjectResult#totalFiles`. */
	totalFiles: number
	/** `AnalyzeProjectResult#analyzedFiles`. */
	analyzedFiles: number
}

export interface Coverage {
	/** Corpus files whose check completed. The engine counts exactly these as analyzed. */
	analyzed: number
	/** Every corpus file the engine did not count, in the order the file list had them. */
	unanalyzed: readonly UnanalyzedFile[]
	counts: UnanalyzedCounts
	/** Whether the breakdown accounts for exactly what the engine reported. */
	reconciled: boolean
	/** One message per broken identity, phrased for the `problems` list. Empty when reconciled. */
	discrepancies: readonly string[]
}

/**
 * Splits `totalFiles - analyzedFiles` into the reasons behind it.
 *
 * The breakdown is exhaustive against the engine as it stands, not by estimate. `analyzeProject`
 * records a URI as analyzed exactly when `checkWithoutLintFlush` returned true, and the event that
 * carries the result to a listener derives its `checkOutcome` from the same node: `failed` when the
 * checker threw, `complete` when it left results behind, `not-run` otherwise. So a corpus file
 * either published `complete` during the analysis — and is one of `analyzedFiles` — or it did not,
 * and the reason it did not is one of the four above.
 *
 * ### What the identities at the end check, and what they do not
 *
 * They compare three counts against the three the engine returned. Passing them means the rebuilt
 * file list has the same *length* as the one the analysis walked, that as many files completed
 * their check as the engine counted, and that the breakdown accounts for exactly the difference
 * between the two. A publish this classification has no reason for is caught as well, since it is
 * left out of the breakdown rather than filed under a reason that would misdescribe it.
 *
 * **They do not establish that the two file lists hold the same URIs.** `analyzeProject` returns
 * the length of its list and never the list itself, so there is nothing to compare a set against;
 * two lists of equal length whose completed and uncompleted files also happen to split the same way
 * would reconcile while every URI named below is the wrong one. Nothing here would notice.
 *
 * What rules that out is not checked but assumed, and the assumption is narrow enough to state.
 * `analyzer.ts` rebuilds the list from the project between `ready()` and `analyzeProject()`, with
 * nothing in between that could change it, and this action installs a `StaticFileWatcher` whose set
 * of files is fixed once `ready()` has enumerated it. The two snapshots are therefore the same
 * snapshot. A watcher that reacted to file changes, an engine that listed its files by a different
 * rule than the expression `listCorpusFiles` transcribes, or a second lifecycle operation between
 * the two calls would each break that, and would do so silently — counts that still agree while the
 * URIs have drifted. The reason those are acceptable risks is that all three are changes to this
 * repository or to a pinned submodule, and none of them is something a corpus can trigger.
 */
export function buildCoverage(input: CoverageInput): Coverage {
	const counts: UnanalyzedCounts = {
		'config-file': 0,
		'never-published': 0,
		'checker-failed': 0,
		'check-not-run': 0,
	}
	const unanalyzed: UnanalyzedFile[] = []
	/** URIs whose publish carried something this classification has no reason for. */
	const unrecognized: { uri: string; outcome: string }[] = []
	let analyzed = 0

	for (const uri of input.corpusFiles) {
		const outcome = input.analyzePublishes.get(uri)
		let reason: UnanalyzedReason
		switch (outcome) {
			case 'complete':
				analyzed += 1
				continue
			case 'failed':
				reason = 'checker-failed'
				break
			case 'not-run':
				reason = 'check-not-run'
				break
			case undefined:
				// Being a configuration file is a refinement of never having been published, and it
				// is only reached once the publish record has been consulted. Checked first, it
				// would file a configuration file whose checker threw under the one reason that
				// means "nothing is wrong here" — the precise substitution this breakdown exists to
				// make impossible.
				reason = input.isConfigFile(uri) ? 'config-file' : 'never-published'
				break
			default: {
				// A `switch` with this branch rather than a chain of comparisons, so that an engine
				// which grows a fifth outcome is a type error here instead of a file quietly filed
				// under whichever reason the chain ended on. The assignment below is what enforces
				// that: it only compiles while every member of the union is handled above.
				//
				// The branch still does something at runtime, because the type is not the thing
				// that changes first. The engine is a pinned submodule and this union is a
				// transcription of its event; a bump that adds an outcome without this file
				// following would otherwise land a value no case matches, and the arm that caught
				// it would report a wrong reason with the counts still adding up. Left out of the
				// breakdown and named as a discrepancy instead — a misdescribed file is worse than
				// an admittedly undescribed one.
				const unhandled: never = outcome
				unrecognized.push({ uri, outcome: String(unhandled) })
				continue
			}
		}
		counts[reason] += 1
		unanalyzed.push({ uri, reason })
	}

	// Three identities rather than one. Two of them are implied by the third whenever the walk and
	// the classification agree, which is the case where none of this matters; when they disagree,
	// checking them apart is what says whether the file list was rebuilt differently, whether the
	// completed checks were counted differently, or whether the remainder simply does not add up.
	//
	// They compare counts, and only counts. What that covers and what it does not is spelled out on
	// this function.
	const discrepancies: string[] = []
	if (unrecognized.length > 0) {
		// First, because it explains the identities that are about to fail as a consequence: a file
		// left out of the breakdown makes the remainder come up short.
		const named = unrecognized
			.slice(0, MAX_NAMED_UNRECOGNIZED_OUTCOMES)
			.map(({ uri, outcome }) => `${uri} (${outcome})`)
		if (unrecognized.length > named.length) {
			named.push(`and ${unrecognized.length - named.length} more`)
		}
		discrepancies.push(
			`${unrecognized.length} file(s) published a check outcome this action does not `
				+ `recognize, so no reason could be assigned to them: ${named.join(', ')}`,
		)
	}
	if (input.corpusFiles.length !== input.totalFiles) {
		discrepancies.push(
			`the corpus file list was rebuilt as ${input.corpusFiles.length} file(s), but the engine `
				+ `reported ${input.totalFiles}; the unanalyzed breakdown is describing a different set `
				+ 'of files than the analysis walked',
		)
	}
	if (analyzed !== input.analyzedFiles) {
		discrepancies.push(
			`${analyzed} file(s) published a completed check during the analysis, but the engine `
				+ `counted ${input.analyzedFiles} as analyzed`,
		)
	}
	const expectedUnanalyzed = input.totalFiles - input.analyzedFiles
	if (unanalyzed.length !== expectedUnanalyzed) {
		discrepancies.push(
			`the unanalyzed breakdown accounts for ${unanalyzed.length} file(s), but the engine left `
				+ `${expectedUnanalyzed} unanalyzed`,
		)
	}

	return {
		analyzed,
		unanalyzed,
		counts,
		reconciled: discrepancies.length === 0,
		discrepancies,
	}
}

/** `config-file: 1, never-published: 0, ...`, in the fixed order, for a single log line. */
export function formatUnanalyzedCounts(counts: UnanalyzedCounts): string {
	return UNANALYZED_REASONS.map((reason) => `${reason}: ${counts[reason]}`).join(', ')
}

/**
 * The URIs, one per line, with anything past `limit` replaced by a count.
 *
 * A corpus that stopped being analyzed at all would otherwise print one line per file, and the
 * listing exists to name a handful of unexpected files, not to reproduce the corpus.
 */
export function formatUnanalyzedFiles(
	files: readonly UnanalyzedFile[],
	limit: number,
): string[] {
	const lines = files.slice(0, limit).map((file) => `  ${file.reason} ${file.uri}`)
	if (files.length > limit) {
		lines.push(`  and ${files.length - limit} more`)
	}
	return lines
}
