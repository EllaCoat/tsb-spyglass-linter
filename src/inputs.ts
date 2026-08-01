import path from 'node:path'
import { candidatePathFor } from './baseline.js'

export type Mode = 'check' | 'write-baseline-candidate' | 'shadow'

const MODES: readonly Mode[] = ['check', 'write-baseline-candidate', 'shadow']

export interface Inputs {
	/** Absolute path of the directory holding `spyglass.json`. */
	projectRoot: string
	/** Absolute path of the baseline, resolved against the project root as `action.yml` says. */
	baselinePath: string
	/** Absolute path of the candidate `write-baseline-candidate` writes. */
	candidatePath: string
	mode: Mode
	/**
	 * Waives both comparisons against the size the baseline recorded — the shrink threshold and
	 * the unanalyzed-file allowance. Only ever true in `write-baseline-candidate` mode.
	 */
	allowCorpusShrink: boolean
	/** Absolute path, or `undefined` to let the engine's platform default apply. */
	cacheRoot: string | undefined
	/** Absolute path, or `undefined` when no machine-readable report was requested. */
	jsonReportPath: string | undefined
}

export class InputError extends Error {}

/**
 * `action.yml`'s inputs reach a running action as `INPUT_*` environment variables. Command-line
 * flags of the same name are accepted as well and take precedence, because a baseline candidate
 * has to be generated on a developer's machine before there is anything to commit, and exporting
 * a handful of environment variables to do it is a poor interface.
 */
export function readInputs(argv: readonly string[], env: NodeJS.ProcessEnv): Inputs {
	const flags = parseFlags(argv)

	const read = (name: string, fallback: string): string => {
		const flag = flags.get(name)
		if (flag !== undefined) {
			return flag.trim()
		}
		return (env[envNameOf(name)] ?? fallback).trim()
	}

	const mode = read('mode', 'check')
	if (!isMode(mode)) {
		throw new InputError(`mode must be one of ${MODES.join(', ')}, got "${mode}"`)
	}

	const allowCorpusShrink = readBoolean('allow-corpus-shrink', read('allow-corpus-shrink', 'false'))
	// Rejected outside candidate mode rather than ignored there, because a waiver that lives in a
	// `check` workflow is a permanent one: it would keep passing a corpus that quietly stopped
	// being found, run after run, with nobody looking. In `write-baseline-candidate` the waiver
	// produces a proposal that a person reads before it becomes the baseline, which is the review
	// step the other modes do not have. A legitimate shrink is therefore handled by regenerating
	// the baseline once, not by leaving the check switched off.
	if (allowCorpusShrink && mode !== 'write-baseline-candidate') {
		throw new InputError(
			'allow-corpus-shrink is only accepted with mode: write-baseline-candidate. Regenerate '
				+ 'the baseline there, review the candidate, adopt it, and check runs against the new '
				+ 'size with the guard intact',
		)
	}

	const projectRoot = path.resolve(read('project-root', '.'))
	const baselinePath = path.resolve(
		projectRoot,
		read('baseline-path', '.github/tsb-spyglass-baseline.json'),
	)
	const cacheRoot = read('cache-root', '')
	const jsonReport = read('json-report', '')

	return {
		projectRoot,
		baselinePath,
		candidatePath: candidatePathFor(baselinePath),
		mode,
		allowCorpusShrink,
		cacheRoot: cacheRoot === '' ? undefined : path.resolve(cacheRoot),
		// Resolved against the working directory rather than the project root: the report is an
		// artifact of the run, not part of the corpus.
		jsonReportPath: jsonReport === '' ? undefined : path.resolve(jsonReport),
	}
}

/**
 * Only `true` and `false` are accepted. A typo in a waiver has to be an error rather than a quiet
 * `false`, and — worse — a permissive reading like "any non-empty string is true" would turn one
 * into a quiet `true`.
 */
function readBoolean(name: string, value: string): boolean {
	const normalized = value.toLowerCase()
	if (normalized === '' || normalized === 'false') {
		return false
	}
	if (normalized === 'true') {
		return true
	}
	throw new InputError(`${name} must be true or false, got "${value}"`)
}

/**
 * The environment variable a runner puts an input in.
 *
 * The transformation is uppercasing and spaces to underscores — **hyphens are left alone**, so
 * `project-root` arrives as `INPUT_PROJECT-ROOT`, not `INPUT_PROJECT_ROOT`. This mirrors
 * `@actions/core`'s own `getInput`, and getting it wrong is silent: the lookup misses, the default
 * applies, and the action analyzes `.` while the workflow believes it passed a path.
 */
export function envNameOf(inputName: string): string {
	return `INPUT_${inputName.replace(/ /g, '_').toUpperCase()}`
}

function parseFlags(argv: readonly string[]): Map<string, string> {
	const flags = new Map<string, string>()
	for (let i = 0; i < argv.length; i += 1) {
		const arg = argv[i] ?? ''
		if (!arg.startsWith('--')) {
			throw new InputError(`unexpected argument "${arg}"`)
		}
		const body = arg.slice(2)
		const equals = body.indexOf('=')
		if (equals !== -1) {
			flags.set(body.slice(0, equals), body.slice(equals + 1))
			continue
		}
		const value = argv[i + 1]
		if (value === undefined || value.startsWith('--')) {
			throw new InputError(`--${body} needs a value`)
		}
		flags.set(body, value)
		i += 1
	}
	return flags
}

function isMode(value: string): value is Mode {
	return (MODES as readonly string[]).includes(value)
}
