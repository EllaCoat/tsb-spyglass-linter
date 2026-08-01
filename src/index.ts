import * as core from '@spyglassmc/core'

// Placeholder entry point: Phase 1 only needs to prove that the engine's types resolve and that
// the bundle builds. The real implementation lands in Phase 2.
export function engineSeverityNames(): string[] {
	return [
		core.ErrorSeverity.Hint,
		core.ErrorSeverity.Information,
		core.ErrorSeverity.Warning,
		core.ErrorSeverity.Error,
	].map((s) => String(s))
}

console.log(engineSeverityNames().join(','))
