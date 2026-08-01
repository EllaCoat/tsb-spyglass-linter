import type { Baseline, BaselineEntry } from './baseline.js'
import type { Fingerprinted } from './fingerprint.js'

export type ErrorState = 'new' | 'known'

export interface ClassifiedError extends Fingerprinted {
	state: ErrorState
}

export interface StaleEntry {
	entry: BaselineEntry
	/** How many of the recorded occurrences were not seen this run. */
	missing: number
}

export interface Comparison {
	errors: ClassifiedError[]
	newCount: number
	knownCount: number
	stale: StaleEntry[]
	/** Baseline entries with at least one unmatched occurrence. */
	staleEntryCount: number
	/** Unmatched occurrences, which is larger than `staleEntryCount` for a deduplicated entry. */
	staleOccurrenceCount: number
}

/**
 * Matches this run's errors against the baseline as multisets.
 *
 * The same message can legitimately be reported several times in one file — a malformed NBT
 * compound repeated across a command block, for instance — and those occurrences share a
 * fingerprint by construction. Comparing sets rather than multisets would let a file that gained a
 * second copy of a known error pass, so the recorded `count` is a budget: the first `count`
 * occurrences are known, and everything past it is new.
 */
export function compareToBaseline(
	errors: readonly Fingerprinted[],
	baseline: Baseline | undefined,
): Comparison {
	const budget = new Map<string, number>()
	const entries = new Map<string, BaselineEntry>()
	for (const entry of baseline?.entries ?? []) {
		budget.set(entry.fingerprint, (budget.get(entry.fingerprint) ?? 0) + entry.count)
		entries.set(entry.fingerprint, entry)
	}

	const classified: ClassifiedError[] = []
	let newCount = 0
	let knownCount = 0
	for (const error of errors) {
		const remaining = budget.get(error.fingerprint) ?? 0
		if (remaining > 0) {
			budget.set(error.fingerprint, remaining - 1)
			classified.push({ ...error, state: 'known' })
			knownCount += 1
		} else {
			classified.push({ ...error, state: 'new' })
			newCount += 1
		}
	}

	// Whatever is left in the budget was recorded but not seen. It is reported so that the
	// baseline can be trimmed, and it never fails a run: an error that got fixed must not be a
	// reason to fail.
	const stale: StaleEntry[] = []
	for (const [fingerprint, missing] of budget) {
		const entry = entries.get(fingerprint)
		if (missing > 0 && entry) {
			stale.push({ entry, missing })
		}
	}

	return {
		errors: classified,
		newCount,
		knownCount,
		stale,
		staleEntryCount: stale.length,
		staleOccurrenceCount: stale.reduce((sum, s) => sum + s.missing, 0),
	}
}
