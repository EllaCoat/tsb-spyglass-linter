import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import type { Finding } from './diagnostics.js'

/**
 * Bump when the inputs below change. A baseline recorded under an older version cannot be matched
 * against, and is rejected rather than silently treated as empty.
 */
export const FINGERPRINT_VERSION = 1

/** 64 bits of SHA-256, hex. Wide enough for corpora of any realistic size, short enough to read. */
const DIGEST_CHARS = 16

export interface Fingerprinted {
	finding: Finding
	fingerprint: string
	contextHash: string
}

/**
 * Reads corpus files so that a finding can be identified by what it points at rather than by where
 * it sits.
 *
 * The files are read once and kept split into lines: diagnostics cluster into a handful of files,
 * and every finding in a file needs the same lines.
 */
export class SourceLines {
	readonly #corpusRoot: string
	readonly #cache = new Map<string, readonly string[]>()

	constructor(corpusRoot: string) {
		this.#corpusRoot = corpusRoot
	}

	linesOf(relativePath: string): readonly string[] {
		const cached = this.#cache.get(relativePath)
		if (cached !== undefined) {
			return cached
		}
		let lines: readonly string[]
		try {
			const text = fs.readFileSync(path.join(this.#corpusRoot, relativePath), 'utf8')
			// The same line separators `TextDocument` recognizes, so that these indices agree with
			// the positions the engine reported.
			lines = text.split(/\r\n|\r|\n/)
		} catch {
			// A file that vanished between the analysis and this read still deserves a stable
			// fingerprint; an empty context degrades identification to path plus message.
			lines = []
		}
		this.#cache.set(relativePath, lines)
		return lines
	}
}

/**
 * Concatenates the parts of a hash input so that no two different lists of parts can produce the
 * same string. Each part is prefixed with its length, which a plain separator character cannot
 * guarantee: any character chosen as a separator may also occur inside a diagnostic message.
 */
function joinParts(parts: readonly string[]): string {
	return parts.map((part) => `${part.length}:${part}`).join('|')
}

function digest(parts: readonly string[]): string {
	return crypto.createHash('sha256').update(joinParts(parts)).digest('hex').slice(0, DIGEST_CHARS)
}

/**
 * The text the diagnostic's range covers, plus the lines that range starts and ends on with their
 * whitespace collapsed.
 *
 * Only the first and last line are used even when the range spans more: a range covering a whole
 * block would otherwise make every unrelated edit inside that block look like a new error.
 * Whitespace is collapsed so that reindenting a file does not invalidate the baseline.
 */
function contextOf(finding: Finding, lines: SourceLines): string {
	const fileLines = lines.linesOf(finding.path)
	const startLine = fileLines[finding.startLine] ?? ''
	const endLine = fileLines[finding.endLine] ?? ''

	const singleLine = finding.startLine === finding.endLine
	const rangeText = singleLine
		? startLine.slice(finding.startColumn, finding.endColumn)
		: `${startLine.slice(finding.startColumn)}…${endLine.slice(0, finding.endColumn)}`
	const surrounding = singleLine ? [startLine] : [startLine, endLine]

	return joinParts([rangeText, ...surrounding].map(collapseWhitespace))
}

function collapseWhitespace(text: string): string {
	return text.replace(/\s+/g, ' ').trim()
}

/**
 * Identifies a finding by corpus-relative path, message, and a hash of the source it points at.
 *
 * Line and column are deliberately absent. They are display information: inserting a line above a
 * known error shifts every diagnostic below it, and a fingerprint that included the position would
 * report the entire tail of the file as new errors on a change that touched none of them. The
 * `source` field is absent for a related reason — it carries the game version, so every entry
 * would expire the day the pack moves to a new Minecraft version — and there is no rule identifier
 * to use, because the engine does not produce one.
 */
export function fingerprintOf(finding: Finding, lines: SourceLines): Fingerprinted {
	const contextHash = digest([contextOf(finding, lines)])
	return {
		finding,
		contextHash,
		fingerprint: digest([
			String(FINGERPRINT_VERSION),
			finding.path,
			finding.message,
			contextHash,
		]),
	}
}

export function fingerprintAll(findings: readonly Finding[], corpusRoot: string): Fingerprinted[] {
	const lines = new SourceLines(corpusRoot)
	return findings.map((finding) => fingerprintOf(finding, lines))
}
