import * as core from '@spyglassmc/core'

/**
 * LSP `DiagnosticSeverity`: `Error = 1`, `Warning = 2`, `Information = 3`, `Hint = 4`.
 *
 * The engine is not the source of these numbers — `core.ErrorSeverity` is `Hint = 0`,
 * `Information = 1`, `Warning = 2`, `Error = 3` — but every consumer of this action's output
 * (editors, the LSP-route dumps the analyzer was validated against, the JSON report) speaks the LSP
 * numbering, so the conversion happens once, here, at the boundary.
 */
export type LspSeverity = 1 | 2 | 3 | 4

export type SeverityName = 'error' | 'warning' | 'information' | 'hint'

/**
 * The two scales run in opposite directions, so this is written case by case rather than as
 * arithmetic: an off-by-one in a formula would silently invert every severity in the report —
 * hints would fail the build and errors would be reported as hints — while still producing
 * plausible-looking numbers.
 */
export function toLspSeverity(severity: core.ErrorSeverity): LspSeverity {
	switch (severity) {
		case core.ErrorSeverity.Error:
			return 1
		case core.ErrorSeverity.Warning:
			return 2
		case core.ErrorSeverity.Information:
			return 3
		case core.ErrorSeverity.Hint:
			return 4
		default:
			throw new Error(`unknown core severity: ${String(severity)}`)
	}
}

const NAMES: Record<LspSeverity, SeverityName> = {
	1: 'error',
	2: 'warning',
	3: 'information',
	4: 'hint',
}

export function severityName(severity: LspSeverity): SeverityName {
	return NAMES[severity]
}
