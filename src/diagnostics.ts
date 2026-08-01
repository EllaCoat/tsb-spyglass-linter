import path from 'node:path'
import url from 'node:url'
import type { AnalysisRun, PublishedDocument } from './analyzer.js'
import type { LspSeverity } from './severity.js'
import { severityName } from './severity.js'

export interface Finding {
	/** POSIX path relative to the corpus root. */
	path: string
	/** Zero-based, as the engine reports it. Rendered one-based. */
	startLine: number
	startColumn: number
	endLine: number
	endColumn: number
	severity: LspSeverity
	/** Corpus-root-relative: see {@link normalizeMessage}. */
	message: string
	/**
	 * The rule name the engine appends to some messages. Extracted for display and for the
	 * annotation title only — most diagnostics have none, so it cannot identify a finding.
	 */
	rule: string | undefined
	/** The diagnostic's `source` with the game version removed: see {@link stripVersion}. */
	source: string | undefined
	checkOutcome: PublishedDocument['checkOutcome']
}

/**
 * The engine has no structured rule identifier: a lint rule's name reaches the report only as this
 * suffix on the message text, and checker diagnostics do not carry one at all.
 */
const RULE_SUFFIX = /\(rule: ([^()]+)\)\s*$/

/**
 * `source` is the game version the project was analyzed against — `1.20.4` on the direct route,
 * `spyglassmc(1.20.4)` once the language server has wrapped it. Recording the version verbatim in
 * a baseline would invalidate every entry the day the pack moves to a new Minecraft version, which
 * is why the version is stripped here and why the result is never part of a fingerprint.
 */
export function stripVersion(source: string | undefined): string | undefined {
	if (source === undefined) {
		return undefined
	}
	const stripped = source.replace(/\(?\b\d+(?:\.\d+)+(?:-[\w.]+)?\)?/g, '').trim()
	return stripped === '' ? undefined : stripped
}

/**
 * Some diagnostics quote another file of the same corpus, and they quote it as an absolute
 * `file://` URI — the visibility-conflict rule names the file it conflicts with, for instance.
 * Left alone, a baseline recorded on one machine would never match the same corpus checked out at
 * a different path, which is precisely what happens between a developer's working copy and a CI
 * runner. Rewriting the corpus root to a fixed marker keeps the comparison exact while making it
 * portable.
 */
export function normalizeMessage(message: string, projectRootUri: string): string {
	return message.split(projectRootUri).join('<project>/')
}

/**
 * The corpus-relative path of a URI, or `undefined` when the URI is not a file inside the corpus.
 *
 * Not every document the engine publishes is one: the vanilla data it unpacks is served from an
 * archive URI with its own scheme, and mcdoc definitions can come from a dependency directory
 * outside the project root. Those are neither the author's to fix nor the corpus's to be judged
 * by. The check goes through `fileURLToPath` rather than comparing URI strings, so that a
 * difference in percent-encoding between the engine's normalized URIs and this action's cannot
 * quietly discard the entire corpus.
 */
function toRelativePath(uri: string, projectRootPath: string): string | undefined {
	if (!uri.startsWith('file:')) {
		return undefined
	}
	let absolute: string
	try {
		absolute = url.fileURLToPath(uri)
	} catch {
		return undefined
	}
	const relative = path.relative(projectRootPath, absolute)
	if (relative === '' || relative.startsWith('..') || path.isAbsolute(relative)) {
		return undefined
	}
	return relative.split(path.sep).join('/')
}

export interface FindingSet {
	findings: Finding[]
	/** Diagnostics reported against files outside the corpus, which are counted but not judged. */
	externalDiagnostics: number
}

export function toFindings(run: AnalysisRun): FindingSet {
	const projectRootPath = url.fileURLToPath(run.projectRootUri)
	const findings: Finding[] = []
	let externalDiagnostics = 0
	for (const document of run.documents) {
		const relative = toRelativePath(document.uri, projectRootPath)
		if (relative === undefined) {
			externalDiagnostics += document.diagnostics.length
			continue
		}
		for (const diagnostic of document.diagnostics) {
			const message = normalizeMessage(diagnostic.message, run.projectRootUri)
			findings.push({
				path: relative,
				startLine: diagnostic.posRange.start.line,
				startColumn: diagnostic.posRange.start.character,
				endLine: diagnostic.posRange.end.line,
				endColumn: diagnostic.posRange.end.character,
				severity: diagnostic.severity,
				message,
				rule: RULE_SUFFIX.exec(message)?.[1],
				source: stripVersion(diagnostic.source),
				checkOutcome: document.checkOutcome,
			})
		}
	}
	return { findings: sortFindings(findings), externalDiagnostics }
}

/**
 * Path, then line, then column, as the report requires. Message and severity break the remaining
 * ties so that two runs over the same corpus emit byte-identical output: diagnostics that share a
 * position do occur, and `Array#sort` would otherwise be free to order them differently between
 * runs. Comparison is by code unit rather than `localeCompare`, whose result depends on the
 * runner's locale.
 */
export function sortFindings(findings: Finding[]): Finding[] {
	return findings.sort((a, b) =>
		compare(a.path, b.path)
		|| a.startLine - b.startLine
		|| a.startColumn - b.startColumn
		|| a.severity - b.severity
		|| compare(a.message, b.message)
	)
}

function compare(a: string, b: string): number {
	return a < b ? -1 : a > b ? 1 : 0
}

/**
 * One diagnostic per line, so that the log stays greppable. A message can contain line breaks —
 * mcdoc type mismatches are printed over several lines — and those are escaped rather than
 * dropped, because the text after the break is often the informative half.
 */
export function formatFinding(finding: Finding): string {
	const location = `${finding.path}:${finding.startLine + 1}:${finding.startColumn + 1}`
	return `${location} ${severityName(finding.severity)} ${escapeMessage(finding.message)}`
}

export function escapeMessage(message: string): string {
	return message.replace(/\r/g, '\\r').replace(/\n/g, '\\n')
}

export function countBySeverity(findings: readonly Finding[]): Record<LspSeverity, number> {
	const counts: Record<LspSeverity, number> = { 1: 0, 2: 0, 3: 0, 4: 0 }
	for (const finding of findings) {
		counts[finding.severity] += 1
	}
	return counts
}
