import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { after, describe, test } from 'node:test'
import { BASELINE_SCHEMA_VERSION, buildBaseline, loadBaseline, writeBaseline } from './baseline.ts'
import { FINGERPRINT_VERSION } from './fingerprint.ts'
import { decideOutcome } from './outcome.ts'

// `.ts` specifiers on every runtime import: Node's type stripping does not rewrite them, so the
// `.js` extension the rest of `src/` writes would be looked for under that exact name and not
// found. `baseline.ts` reaches only `node:*` and `fingerprint.ts` at runtime, and `outcome.ts`
// reaches nothing, which is what lets both be loaded here without the bundler that resolves the
// engine.

const MODES = ['check', 'write-baseline-candidate', 'shadow'] as const

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tsb-spyglass-baseline-'))
let nextFile = 0

after(() => {
	fs.rmSync(dir, { recursive: true, force: true })
})

function tempFile(): string {
	nextFile += 1
	return path.join(dir, `baseline-${nextFile}.json`)
}

/** Writes `contents` verbatim — not through `writeBaseline` — so a file shape can be malformed. */
function loadRaw(contents: unknown): ReturnType<typeof loadBaseline> {
	const file = tempFile()
	fs.writeFileSync(file, JSON.stringify(contents))
	return loadBaseline(file)
}

function reasonOf(load: ReturnType<typeof loadBaseline>): string {
	return load.kind === 'invalid' ? load.reason : ''
}

function currentBaseline(overrides: Record<string, unknown> = {}): Record<string, unknown> {
	return {
		schemaVersion: BASELINE_SCHEMA_VERSION,
		fingerprintVersion: FINGERPRINT_VERSION,
		engineSha: '',
		generatedAt: '',
		entries: [],
		...overrides,
	}
}

/**
 * A baseline as version 1 wrote it, including the `corpus` section that version 2 dropped. Kept
 * verbatim rather than derived from the current writer, because the point of the tests below is
 * that this exact shape is what a repository has on disk when it upgrades.
 *
 * This is the only place the retired section is written, and it is written as data rather than read
 * as a field. A search for it across `src/` should find nothing else.
 */
function version1Baseline(): Record<string, unknown> {
	return {
		schemaVersion: 1,
		fingerprintVersion: FINGERPRINT_VERSION,
		engineSha: '2b97cceea397f52d96587135d1ec01b74e426a43',
		generatedAt: '2026-08-01T00:00:00.000Z',
		corpus: { totalFiles: 2047, analyzedFiles: 2046, unanalyzedFilesAllowance: 1 },
		entries: [],
	}
}

describe('loadBaseline against an older schema', () => {
	test('rejects a version 1 file and says how to replace it', () => {
		const load = loadRaw(version1Baseline())

		assert.equal(load.kind, 'invalid')
		assert.equal(
			reasonOf(load),
			`has schemaVersion 1, but this action reads version ${BASELINE_SCHEMA_VERSION}; `
				+ 'regenerate it with mode: write-baseline-candidate, review the candidate, and adopt '
				+ 'it as the baseline',
		)
	})

	// Version 1 is not readable as version 2 with the version number swapped, but not because
	// anything rejects the leftover section: the entries are all version 2 reads, and a hand-edited
	// file therefore loads. Stated as a test so that the permissiveness is a decision on record —
	// an unknown key is not evidence of anything, and the schema version is what the reader trusts.
	test('accepts a version 1 file whose section is left in place and version corrected', () => {
		const load = loadRaw({ ...version1Baseline(), schemaVersion: BASELINE_SCHEMA_VERSION })

		assert.equal(load.kind, 'ok')
		assert.deepEqual(load.kind === 'ok' ? load.baseline.entries : undefined, [])
	})

	test('says how to replace a file whose fingerprint version moved as well', () => {
		const load = loadRaw(currentBaseline({ fingerprintVersion: FINGERPRINT_VERSION + 1 }))

		assert.equal(load.kind, 'invalid')
		assert.match(reasonOf(load), /regenerate it with mode: write-baseline-candidate/)
	})
})

/**
 * What an unreadable baseline does to a run, per mode. `check` is the only mode that needs one, so
 * it is the only mode a rejected file can stop — and the modes whose job is to produce a
 * replacement must not be stopped by the very file they would replace.
 *
 * This walks `decideOutcome` with the problems `run.ts` would have collected rather than running
 * the action, which needs the engine. What it pins is the shape of the decision: that a rejected
 * baseline is a diagnostic-level concern in one mode and nothing at all in the others, and that an
 * infrastructure problem overrides that in every mode.
 */
describe('an unreadable baseline, by mode', () => {
	// `run.ts` raises a problem for a baseline it cannot read only when the mode requires one, and
	// notes it otherwise. Both branches are reproduced here from the same input.
	function problemsFor(mode: (typeof MODES)[number], reason: string): string[] {
		return mode === 'check' ? [`the baseline at <path> ${reason}`] : []
	}

	test('fails check and is ignored by the other modes', () => {
		const reason = reasonOf(loadRaw(version1Baseline()))
		assert.notEqual(reason, '')

		for (const mode of MODES) {
			const outcome = decideOutcome({
				mode,
				newErrors: 0,
				infrastructureProblems: problemsFor(mode, reason),
			})
			if (mode === 'check') {
				assert.equal(outcome.kind, 'infrastructure-failure')
				assert.match(
					outcome.kind === 'infrastructure-failure' ? outcome.message : '',
					/schemaVersion 1/,
				)
			} else {
				assert.equal(outcome.kind, 'success', `expected ${mode} to ignore the baseline`)
			}
		}
	})

	// The distinction the two failure kinds exist for: a run that could not analyze the corpus has
	// found nothing, so its silence is not a result, and that holds in the modes that never fail on
	// diagnostics too.
	test('fails every mode when the analysis itself is the problem', () => {
		for (const mode of MODES) {
			const outcome = decideOutcome({
				mode,
				newErrors: 0,
				infrastructureProblems: ['no files were analyzed (the corpus walk found 0)'],
			})
			assert.equal(outcome.kind, 'infrastructure-failure', `expected ${mode} to fail`)
		}
	})

	test('fails only check on a new error', () => {
		for (const mode of MODES) {
			const outcome = decideOutcome({ mode, newErrors: 3, infrastructureProblems: [] })
			assert.equal(
				outcome.kind,
				mode === 'check' ? 'diagnostic-failure' : 'success',
				`unexpected verdict for ${mode}`,
			)
		}
	})
})

describe('loadBaseline against the current schema', () => {
	test('reads a file that records entries and nothing else', () => {
		const load = loadRaw(currentBaseline({
			engineSha: 'abc',
			generatedAt: '2026-08-01T00:00:00.000Z',
			entries: [{
				fingerprint: 'f1',
				count: 2,
				path: 'data/ns/function/a.mcfunction',
				message: 'Expected a resource location',
				contextHash: 'c1',
				location: { line: 3, column: 5 },
			}],
		}))

		assert.equal(load.kind, 'ok')
		assert.deepEqual(load.kind === 'ok' ? load.baseline.entries : undefined, [{
			fingerprint: 'f1',
			count: 2,
			path: 'data/ns/function/a.mcfunction',
			message: 'Expected a resource location',
			contextHash: 'c1',
			location: { line: 3, column: 5 },
		}])
	})

	test('rejects a file with no entries array', () => {
		const load = loadRaw(currentBaseline({ entries: undefined }))

		assert.equal(load.kind, 'invalid')
		assert.match(reasonOf(load), /has no "entries" array/)
	})

	// The count is a budget: the first `count` occurrences of a fingerprint are known and the rest
	// are new. A value that is not a usable integer would make that budget meaningless — `n > NaN`
	// is false for every `n` — so it is rejected rather than defaulted.
	test('rejects an entry count that is not a usable integer', () => {
		for (const count of [null, 'two', 0, -1, 1.5]) {
			const load = loadRaw(currentBaseline({
				entries: [{ fingerprint: 'f1', count, path: '', message: '', contextHash: '' }],
			}))

			assert.equal(load.kind, 'invalid', `expected ${JSON.stringify(count)} to be rejected`)
			assert.match(reasonOf(load), /has an unusable count at index 0/)
		}
	})

	test('rejects an entry with no fingerprint', () => {
		const load = loadRaw(currentBaseline({ entries: [{ count: 1 }] }))

		assert.equal(load.kind, 'invalid')
		assert.match(reasonOf(load), /has no fingerprint at index 0/)
	})

	test('reports a missing file apart from an unreadable one', () => {
		assert.equal(loadBaseline(path.join(dir, 'does-not-exist.json')).kind, 'missing')

		const file = tempFile()
		fs.writeFileSync(file, '{ not json')
		assert.equal(loadBaseline(file).kind, 'invalid')
	})
})

describe('a baseline this action wrote', () => {
	test('round-trips through the reader', () => {
		const file = tempFile()
		const built = buildBaseline({
			errors: [],
			engineSha: 'abc',
			now: new Date('2026-08-01T00:00:00.000Z'),
		})
		writeBaseline(file, built)

		assert.equal(built.schemaVersion, BASELINE_SCHEMA_VERSION)

		const load = loadBaseline(file)
		assert.equal(load.kind, 'ok')
		assert.deepEqual(load.kind === 'ok' ? load.baseline : undefined, built)
	})
})
