import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import type { CheckOutcome, Coverage } from './coverage.ts'
import { buildCoverage, formatUnanalyzedCounts, formatUnanalyzedFiles } from './coverage.ts'
import { decideOutcome } from './outcome.ts'

// `.ts` specifiers, unlike everywhere else in `src/`. Node's type stripping erases annotations
// without rewriting import paths, so the `.js` extension the bundle sources use would be resolved
// literally here and not found. The modules imported above are the two that reach no engine
// package, which is what lets this file run without the bundler that resolves `@spyglassmc/*`.

// What that leaves outside these tests is worth stating plainly. `analyzer.ts` builds both inputs
// `buildCoverage` reads — the rebuilt file list, and the publish record scoped to the analysis pass
// — and `run.ts` is what carries a broken identity into `problems` and holds back the baseline
// candidate. Both import the engine, so neither runs here: handing `buildCoverage` a synthetic map
// proves the classification, not that the map was collected over the right window. That half is
// covered by running the action against the two production corpora, where the same identities are
// checked against counts the engine produced on its own — which is why a release cannot rely on
// this file alone.

const ROOT = 'file:///corpus/'

/**
 * Stands in for `ConfigService.isConfigFile`, transcribed from the engine's own definition rather
 * than imported: importing it would pull the engine into this file. The list is the engine's
 * `ConfigService.ConfigFileNames`, and the run passes the real predicate.
 */
const CONFIG_FILE_NAMES = ['spyglass.json', '.spyglassrc', '.spyglassrc.json']

function isConfigFile(uri: string): boolean {
	return CONFIG_FILE_NAMES.some((name) => uri.endsWith(`/${name}`))
}

/** A corpus file and what it published during the analysis, or `undefined` for no publish at all. */
type Entry = readonly [uri: string, outcome: CheckOutcome | undefined]

interface EngineCounts {
	/** Defaults to the number of entries, which is what a healthy run reports. */
	totalFiles?: number
	/** Defaults to the number of entries that published `complete`. */
	analyzedFiles?: number
}

function coverageOf(entries: readonly Entry[], engine: EngineCounts = {}): Coverage {
	const analyzePublishes = new Map<string, CheckOutcome>()
	for (const [uri, outcome] of entries) {
		if (outcome !== undefined) {
			analyzePublishes.set(uri, outcome)
		}
	}
	return buildCoverage({
		corpusFiles: entries.map(([uri]) => uri),
		analyzePublishes,
		isConfigFile,
		totalFiles: engine.totalFiles ?? entries.length,
		analyzedFiles: engine.analyzedFiles
			?? entries.filter(([, outcome]) => outcome === 'complete').length,
	})
}

describe('buildCoverage classification', () => {
	test('files each unanalyzed reason under its own name', () => {
		const coverage = coverageOf([
			[`${ROOT}spyglass.json`, undefined],
			[`${ROOT}data/complete.mcfunction`, 'complete'],
			[`${ROOT}data/threw.mcfunction`, 'failed'],
			[`${ROOT}data/unchecked.mcfunction`, 'not-run'],
			[`${ROOT}data/unreachable.mcfunction`, undefined],
		])

		assert.equal(coverage.analyzed, 1)
		assert.deepEqual(coverage.counts, {
			'config-file': 1,
			'never-published': 1,
			'checker-failed': 1,
			'check-not-run': 1,
		})
		assert.deepEqual(coverage.unanalyzed, [
			{ uri: `${ROOT}spyglass.json`, reason: 'config-file' },
			{ uri: `${ROOT}data/threw.mcfunction`, reason: 'checker-failed' },
			{ uri: `${ROOT}data/unchecked.mcfunction`, reason: 'check-not-run' },
			{ uri: `${ROOT}data/unreachable.mcfunction`, reason: 'never-published' },
		])
		assert.equal(coverage.reconciled, true)
		assert.deepEqual(coverage.discrepancies, [])
	})

	test('reports no configuration file when the project has none', () => {
		const coverage = coverageOf([
			[`${ROOT}data/complete.mcfunction`, 'complete'],
			[`${ROOT}data/unreachable.mcfunction`, undefined],
		])

		assert.equal(coverage.counts['config-file'], 0)
		assert.equal(coverage.counts['never-published'], 1)
		assert.equal(coverage.reconciled, true)
	})

	// The substitution this breakdown exists to prevent: on a corpus whose only unanalyzed file is
	// normally the configuration file, a checker failure reported as `config-file` would look
	// exactly like every healthy run.
	test('does not file a configuration file whose checker threw under config-file', () => {
		const coverage = coverageOf([[`${ROOT}spyglass.json`, 'failed']])

		assert.deepEqual(coverage.unanalyzed, [
			{ uri: `${ROOT}spyglass.json`, reason: 'checker-failed' },
		])
		assert.equal(coverage.counts['config-file'], 0)
	})

	test('ignores publishes for URIs outside the corpus file list', () => {
		const coverage = coverageOf([[`${ROOT}data/complete.mcfunction`, 'complete']])
		const withOutsider = buildCoverage({
			corpusFiles: [`${ROOT}data/complete.mcfunction`],
			// A dependency's mcdoc, published from outside the walk. The engine does not count it
			// either, so counting it here would break the reconciliation rather than pass silently.
			analyzePublishes: new Map<string, CheckOutcome>([
				[`${ROOT}data/complete.mcfunction`, 'complete'],
				['archive:///vanilla-mcdoc.tar.gz!/java/server/entity.mcdoc', 'complete'],
			]),
			isConfigFile,
			totalFiles: 1,
			analyzedFiles: 1,
		})

		assert.deepEqual(withOutsider, coverage)
	})
})

/**
 * An engine that grows a fifth check outcome is a type error in `coverage.ts` as long as
 * `CheckOutcome` follows it. The dangerous bump is the one where it does not: the union is a
 * transcription of the engine's event, so a value no case matches can reach a run that type-checks
 * clean. The cast below is that state, which is why it has to go through `unknown`.
 */
describe('buildCoverage against an outcome it does not recognize', () => {
	const UNRECOGNIZED = 'skipped' as unknown as CheckOutcome

	test('leaves the file out of the breakdown and reports it as a discrepancy', () => {
		const coverage = coverageOf([
			[`${ROOT}data/complete.mcfunction`, 'complete'],
			[`${ROOT}data/strange.mcfunction`, UNRECOGNIZED],
		], { totalFiles: 2, analyzedFiles: 1 })

		// Not filed under any reason: every count is zero and the listing is empty, so nothing in
		// the report describes this file at all.
		assert.deepEqual(coverage.unanalyzed, [])
		assert.deepEqual(coverage.counts, {
			'config-file': 0,
			'never-published': 0,
			'checker-failed': 0,
			'check-not-run': 0,
		})
		assert.equal(coverage.analyzed, 1)

		assert.equal(coverage.reconciled, false)
		assert.match(
			coverage.discrepancies[0] ?? '',
			/1 file\(s\) published a check outcome this action does not recognize/,
		)
		assert.match(coverage.discrepancies[0] ?? '', /data\/strange\.mcfunction \(skipped\)/)
		// The file it could not classify is missing from the remainder as well, which the third
		// identity catches on its own.
		assert.match(
			coverage.discrepancies.join('\n'),
			/the unanalyzed breakdown accounts for 0 file\(s\), but the engine left 1 unanalyzed/,
		)
	})

	test('fails the run in every mode', () => {
		const coverage = coverageOf([[`${ROOT}data/strange.mcfunction`, UNRECOGNIZED]], {
			totalFiles: 1,
			analyzedFiles: 0,
		})

		for (const mode of ['check', 'write-baseline-candidate', 'shadow'] as const) {
			const outcome = decideOutcome({
				mode,
				newErrors: 0,
				infrastructureProblems: coverage.discrepancies,
			})
			assert.equal(outcome.kind, 'infrastructure-failure')
		}
	})

	test('names a bounded number of the files and counts the rest', () => {
		const entries: Entry[] = Array.from(
			{ length: 5 },
			(_, i) => [`${ROOT}data/${i}.mcfunction`, UNRECOGNIZED] as const,
		)
		const coverage = coverageOf(entries, { totalFiles: 5, analyzedFiles: 0 })

		assert.match(coverage.discrepancies[0] ?? '', /^5 file\(s\) published a check outcome/)
		assert.match(coverage.discrepancies[0] ?? '', /and 2 more$/)
	})
})

describe('buildCoverage against a publish record scoped to ready()', () => {
	const READY_ONLY = `${ROOT}data/only-ready-published.mcfunction`
	const entries: readonly Entry[] = [
		[`${ROOT}data/complete.mcfunction`, 'complete'],
		// Published by `ready()` and never revisited: the analysis was cancelled before reaching
		// it, or its preparation threw and left it out of both `boundUris` and `unreadableUris`.
		[READY_ONLY, undefined],
	]

	test('detects a URI the analysis never published', () => {
		const coverage = coverageOf(entries)

		assert.deepEqual(coverage.unanalyzed, [{ uri: READY_ONLY, reason: 'never-published' }])
		assert.equal(coverage.reconciled, true)
	})

	// The regression this guards: `analyzer.ts` keeps a second record scoped to `analyzeProject()`
	// precisely because the run-wide one still holds what `ready()` staged. Passing the run-wide
	// record makes the file disappear from the breakdown, and the identities are what notice.
	test('does not reconcile when handed the run-wide record instead', () => {
		const coverage = buildCoverage({
			corpusFiles: entries.map(([uri]) => uri),
			analyzePublishes: new Map<string, CheckOutcome>([
				[`${ROOT}data/complete.mcfunction`, 'complete'],
				[READY_ONLY, 'complete'],
			]),
			isConfigFile,
			totalFiles: 2,
			analyzedFiles: 1,
		})

		assert.deepEqual(coverage.unanalyzed, [])
		assert.equal(coverage.reconciled, false)
		assert.equal(coverage.discrepancies.length, 2)
	})
})

/**
 * Each identity has to have a case that breaks it, and no case breaks one alone: the third follows
 * from the other two whenever both hold. Their value is in the combination — two lists that are
 * both off by the same amount satisfy the third and fail the first two, which is exactly the shape
 * of an engine that started counting a different set of files.
 */
describe('buildCoverage reconciliation', () => {
	const rebuiltList = /the corpus file list was rebuilt as/
	const completedCheck = /published a completed check during the analysis/
	const breakdownAccounts = /the unanalyzed breakdown accounts for/

	test('reconciles a healthy run', () => {
		const coverage = coverageOf([
			[`${ROOT}spyglass.json`, undefined],
			[`${ROOT}data/complete.mcfunction`, 'complete'],
		])

		assert.equal(coverage.reconciled, true)
		assert.deepEqual(coverage.discrepancies, [])
	})

	test('flags a file list that is not the one the engine walked', () => {
		const coverage = coverageOf([
			[`${ROOT}data/complete.mcfunction`, 'complete'],
			[`${ROOT}data/unreachable.mcfunction`, undefined],
		], { totalFiles: 3 })

		assert.equal(coverage.reconciled, false)
		assert.match(coverage.discrepancies.join('\n'), rebuiltList)
	})

	test('flags a completed-check count the engine did not agree with', () => {
		const coverage = coverageOf([
			[`${ROOT}data/complete.mcfunction`, 'complete'],
			[`${ROOT}data/unreachable.mcfunction`, undefined],
		], { analyzedFiles: 2 })

		assert.equal(coverage.reconciled, false)
		assert.match(coverage.discrepancies.join('\n'), completedCheck)
	})

	test('flags a remainder that does not add up', () => {
		const coverage = coverageOf([
			[`${ROOT}data/complete.mcfunction`, 'complete'],
			[`${ROOT}data/unreachable.mcfunction`, undefined],
		], { totalFiles: 4 })

		assert.equal(coverage.reconciled, false)
		assert.match(coverage.discrepancies.join('\n'), breakdownAccounts)
	})

	test('flags two lists that are consistently off by the same amount', () => {
		const coverage = coverageOf([
			[`${ROOT}data/complete.mcfunction`, 'complete'],
			[`${ROOT}data/unreachable.mcfunction`, undefined],
		], { totalFiles: 3, analyzedFiles: 2 })

		assert.equal(coverage.reconciled, false)
		assert.match(coverage.discrepancies.join('\n'), rebuiltList)
		assert.match(coverage.discrepancies.join('\n'), completedCheck)
		// The remainder is 1 on both sides, so the third identity holds on its own here.
		assert.doesNotMatch(coverage.discrepancies.join('\n'), breakdownAccounts)
	})

	// A breakdown that disagrees with the engine means the run can no longer say which files went
	// unchecked, which is the definition of an infrastructure failure — and it fails every mode,
	// including the ones that never fail on diagnostics.
	test('turns every discrepancy into an infrastructure failure in every mode', () => {
		const coverage = coverageOf([[`${ROOT}data/complete.mcfunction`, 'complete']], {
			totalFiles: 2,
		})

		for (const mode of ['check', 'write-baseline-candidate', 'shadow'] as const) {
			const outcome = decideOutcome({
				mode,
				newErrors: 0,
				infrastructureProblems: coverage.discrepancies,
			})
			assert.equal(outcome.kind, 'infrastructure-failure')
		}
	})
})

describe('coverage formatting', () => {
	test('names every reason in a fixed order', () => {
		const coverage = coverageOf([[`${ROOT}spyglass.json`, undefined]])

		assert.equal(
			formatUnanalyzedCounts(coverage.counts),
			'config-file: 1, never-published: 0, checker-failed: 0, check-not-run: 0',
		)
	})

	test('replaces everything past the limit with a count', () => {
		const files = Array.from({ length: 5 }, (_, i) => ({
			uri: `${ROOT}data/${i}.mcfunction`,
			reason: 'never-published' as const,
		}))

		assert.deepEqual(formatUnanalyzedFiles(files, 2), [
			`  never-published ${ROOT}data/0.mcfunction`,
			`  never-published ${ROOT}data/1.mcfunction`,
			'  and 3 more',
		])
		assert.equal(formatUnanalyzedFiles(files, 5).length, 5)
	})
})
