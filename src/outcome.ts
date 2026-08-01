import type { Mode } from './inputs.js'

export type Outcome =
	| { kind: 'success' }
	/** The corpus has errors this run is not willing to accept. */
	| { kind: 'diagnostic-failure'; message: string }
	/** The run itself cannot be trusted, so its diagnostics say nothing about the corpus. */
	| { kind: 'infrastructure-failure'; message: string; problems: readonly string[] }

export interface OutcomeInput {
	mode: Mode
	newErrors: number
	/** Everything that made the run untrustworthy, phrased for a human. */
	infrastructureProblems: readonly string[]
}

/**
 * Decides how the run ends, after every report has already been written.
 *
 * The two failure kinds stay apart on purpose. A run that could not analyze the corpus — a
 * cancelled analysis, an initializer that threw, a dependency that failed to download — has found
 * nothing, and reporting that as "no new errors" is the failure mode this action exists to avoid.
 * An infrastructure problem therefore fails in every mode, including the two that never fail on
 * diagnostics: a baseline candidate built from a partial run would record a fraction of the real
 * errors and permanently hide the rest.
 */
export function decideOutcome({ mode, newErrors, infrastructureProblems }: OutcomeInput): Outcome {
	if (infrastructureProblems.length > 0) {
		return {
			kind: 'infrastructure-failure',
			message: `The analysis did not produce a usable result: ${
				infrastructureProblems.join('; ')
			}`,
			problems: infrastructureProblems,
		}
	}
	if (mode === 'check' && newErrors > 0) {
		return {
			kind: 'diagnostic-failure',
			message: `${newErrors} new error${newErrors === 1 ? '' : 's'} not present in the baseline`,
		}
	}
	return { kind: 'success' }
}
