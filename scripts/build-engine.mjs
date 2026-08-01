#!/usr/bin/env node
/**
 * Build the Spyglass engine inside the submodule.
 *
 * The engine is not published to any registry, so it is consumed as a pinned checkout that this
 * repository builds itself. `scripts/build.mjs` then resolves `@spyglassmc/*` against the
 * submodule's own `node_modules` and inlines the result into `dist/index.js`.
 *
 * Consumers of the action never run this: they run the committed bundle.
 */
import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import url from 'node:url'

const root = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..')
const vendor = path.join(root, 'vendor', 'Spyglass')

/** The packages `src/index.ts` imports, directly or through the engine's own cross-imports. */
const REQUIRED_PACKAGES = [
	'core',
	'java-edition',
	'json',
	'locales',
	'mcdoc',
	'mcfunction',
	'nbt',
	'tsb-imp-doc',
]

/** `path/to/file.ts(12,34): error TS1234: message` — the compiler's one-line diagnostic form. */
const DIAGNOSTIC = /^(?<file>[^()]+)\(\d+,\d+\): error TS\d+: /

/**
 * Splits the compiler's diagnostics into the ones this build is allowed to finish despite, and the
 * ones that mean the engine did not compile.
 *
 * Two groups are tolerated, and only these two:
 *
 * - **Anything under a package's `test/`.** Those files import their own package by name
 *   (`@spyglassmc/core` from inside `packages/core/test/`). pnpm does not link a package into
 *   itself and the engine declares no `exports`, so the self-reference does not resolve; every
 *   value it would have introduced then degrades to `any` or `never`, which is where the
 *   accompanying `TS7006`/`TS2322` noise in the same files comes from. Nothing under `test/` is
 *   compiled into the bundle.
 * - **Packages this action does not use.** `playground` and `vscode-extension` import
 *   `@spyglassmc/*` as workspace packages that a fresh checkout has not linked, and `benchmarks`
 *   is in the same position. They are built only because they sit in the same project graph.
 *
 * Everything else is fatal, including a diagnostic this parser does not recognize. The check that
 * used to stand here — "did the required `lib/` files appear?" — cannot tell a fresh output from
 * one a previous build left behind, so a genuine compile error in, say, `packages/core/src` would
 * have been stepped over and the stale bundle shipped.
 */
export function classifyBuildOutput(
	output,
	{ requiredPackages = REQUIRED_PACKAGES, vendorDir = vendor } = {},
) {
	const tolerated = []
	const fatal = []
	for (const raw of output.split('\n')) {
		const line = raw.trim()
		if (!/\berror TS\d+:/.test(line)) {
			continue
		}
		const rawFile = DIAGNOSTIC.exec(line)?.groups?.file
		if (rawFile === undefined) {
			// A diagnostic with no file attached is a whole-project failure — a missing tsconfig
			// reference, a project skipped because its dependency failed — never a per-file one.
			fatal.push(line)
			continue
		}
		const file = normalizeDiagnosticPath(rawFile, vendorDir)
		const pkg = /^packages\/([^/]+)\//.exec(file)?.[1]
		const inTestDirectory = /^packages\/[^/]+\/test\//.test(file)
		if (inTestDirectory || (pkg !== undefined && !requiredPackages.includes(pkg))) {
			tolerated.push(line)
		} else {
			fatal.push(line)
		}
	}
	return { tolerated, fatal }
}

/**
 * A diagnostic's path as a forward-slashed path relative to the submodule root.
 *
 * Both halves matter for the classification above. Without resolving `.` and `..`, a path such as
 * `packages/core/test/../src/index.ts` matches the `test/` rule while actually pointing at code
 * that ships; and without making absolute paths relative, a compiler that reports absolute paths
 * would put every diagnostic outside `packages/…` and turn the known-tolerable ones fatal. A path
 * that resolves to somewhere outside the submodule keeps its leading `..` and matches no rule,
 * which lands it in the fatal group — the safe side.
 */
function normalizeDiagnosticPath(file, vendorDir) {
	const forward = file.split('\\').join('/')
	const relative = path.posix.isAbsolute(forward) || path.isAbsolute(forward)
		? path.relative(vendorDir, forward).split(path.sep).join('/')
		: forward
	return path.posix.normalize(relative)
}

function run(command, args) {
	console.log(`\n$ ${command} ${args.join(' ')}  (in vendor/Spyglass)`)
	execFileSync(command, args, { cwd: vendor, stdio: 'inherit' })
}

/**
 * Same, but the output is needed for {@link classifyBuildOutput} rather than only for a human.
 *
 * `spawnSync` rather than `execFileSync` because how the process ended has to survive as data. A
 * compiler that reported diagnostics and one that was killed by the OOM killer, crashed, or
 * overflowed the output buffer all reach a `catch` block the same way, and the distinction cannot
 * be recovered from the output afterwards: an out-of-buffer run is one whose remaining
 * diagnostics — including any fatal one — were never seen.
 *
 * @returns `abnormal` is a description when the process did not run to a normal exit, `undefined`
 * when it did. `status` is meaningful only in the latter case.
 */
function runCapturing(command, args) {
	console.log(`\n$ ${command} ${args.join(' ')}  (in vendor/Spyglass)`)
	const result = spawnSync(command, args, {
		cwd: vendor,
		encoding: 'utf8',
		// Generous next to the ~100 diagnostics a healthy build prints, so that hitting it means
		// something went wrong rather than that the engine got chattier.
		maxBuffer: 64 * 1024 * 1024,
	})
	return {
		status: result.status,
		abnormal: describeAbnormalExit(result),
		output: `${result.stdout ?? ''}${result.stderr ?? ''}`,
	}
}

/**
 * The exit codes a compiler that ran to completion produces: TypeScript's `ExitStatus.Success` and
 * `DiagnosticsPresent_OutputsGenerated`. A build of this engine returns 2 today, because of the
 * diagnostics {@link classifyBuildOutput} tolerates, and would return 0 if those ever went away.
 *
 * The other documented codes describe a compiler that did not do the work — outputs skipped, an
 * invalid project, a reference cycle — and each of them has to fail the build. Excluding `1` from
 * the accepted set has a second purpose: a wrapper that catches a crashed child and reports its own
 * numeric failure produces exactly `status: 1, signal: null`, and treating that as a normal outcome
 * is how a killed compiler slips through.
 */
const EXPECTED_EXIT_STATUSES = [0, 2]

/**
 * Why a `spawnSync` result is not a compiler that ran and reported, or `undefined` when it is.
 *
 * @param result A `spawnSync` return value: `{ error, signal, status }`.
 */
export function describeAbnormalExit(result) {
	if (result.error) {
		// `ENOBUFS` when the output outgrew `maxBuffer` — the dangerous one, because the output is
		// then truncated and a fatal diagnostic can be sitting in the part that was cut off —
		// `ENOENT` when the toolchain is not there, and so on.
		return `the compiler could not be run to completion: ${result.error.message}`
	}
	if (result.signal) {
		return `the compiler was killed by ${result.signal}`
	}
	if (typeof result.status !== 'number') {
		return 'the compiler exited without a status code'
	}
	if (!EXPECTED_EXIT_STATUSES.includes(result.status)) {
		return `the compiler exited ${result.status}, which is neither success (0) nor `
			+ 'diagnostics-with-outputs (2); a process that crashed under a wrapper, or one that '
			+ 'skipped its outputs, looks like this'
	}
	return undefined
}

/**
 * Fixed cases for the two functions that decide whether a failed compile is shippable.
 *
 * They run on every build rather than living in a test file because the repository has no test
 * runner and no CI step that would execute one, and an unexecuted test is a comment that looks
 * like a guarantee. The build is where the classification matters, so the check sits in its path:
 * if these stop holding, the engine build fails and nobody ships on a classifier that has drifted.
 */
function selfCheck() {
	const V = `${vendor}/`
	const cases = [
		['packages/core/src/index.ts(1,1): error TS2322: x', 'fatal'],
		['packages/core/test/utils.ts(1,1): error TS2307: x', 'tolerated'],
		['packages/playground/src/index.ts(1,1): error TS2307: x', 'tolerated'],
		// `..` must be resolved before the directory is judged, in both directions.
		['packages/core/test/../src/index.ts(1,1): error TS2322: x', 'fatal'],
		['packages/playground/../core/src/index.ts(1,1): error TS2322: x', 'fatal'],
		[`${V}packages/core/test/utils.ts(1,1): error TS2307: x`, 'tolerated'],
		[`${V}packages/core/src/index.ts(1,1): error TS2322: x`, 'fatal'],
		['/elsewhere/index.ts(1,1): error TS2322: x', 'fatal'],
		['packages\\mcdoc\\src\\index.ts(1,1): error TS1005: x', 'fatal'],
		['error TS6053: File not found.', 'fatal'],
		['Building packages...', 'neither'],
	]
	const failures = []
	for (const [line, expected] of cases) {
		const { tolerated, fatal } = classifyBuildOutput(line)
		const actual = fatal.length > 0 ? 'fatal' : tolerated.length > 0 ? 'tolerated' : 'neither'
		if (actual !== expected) {
			failures.push(`expected ${expected}, got ${actual}: ${line}`)
		}
	}

	const exits = [
		[{ error: new Error('ENOBUFS'), status: null, signal: 'SIGTERM' }, true],
		// The compiler watched directly: its signal is the observed one.
		[{ status: null, signal: 'SIGKILL' }, true],
		[{ status: null, signal: null }, true],
		// The wrapper boundary. `pnpm exec` reports a signal-killed compiler as its own numeric
		// failure, and this is the shape that reaches the observer — measured, not assumed. The
		// compiler is spawned directly to avoid producing it at all; this case keeps the build
		// failing if a wrapper is ever reintroduced.
		[{ status: 1, signal: null }, true],
		[{ status: 3, signal: null }, true],
		[{ status: 137, signal: null }, true],
		[{ status: 2, signal: null }, false],
		[{ status: 0, signal: null }, false],
	]
	for (const [result, expectAbnormal] of exits) {
		if ((describeAbnormalExit(result) !== undefined) !== expectAbnormal) {
			failures.push(`exit classification wrong for ${JSON.stringify(result)}`)
		}
	}

	if (failures.length > 0) {
		console.error('\nThe build-output classifier is not behaving as specified:')
		for (const failure of failures) {
			console.error(`  ${failure}`)
		}
		process.exit(1)
	}
}

function main() {
	selfCheck()

	if (!fs.existsSync(path.join(vendor, 'package.json'))) {
		console.error(
			`The Spyglass submodule is missing at ${vendor}.\n`
				+ 'Run: git submodule update --init --recursive',
		)
		process.exit(1)
	}

	run('pnpm', ['install', '--frozen-lockfile'])

	// Removed before the compile, so that the existence check at the end proves this run produced
	// them. Left in place, a previous build's `lib/` satisfies that check no matter how badly this
	// one goes, which is the "stale output adopted as fresh" hole in a different shape: the
	// compiler cannot fail its way into shipping last week's engine if there is nothing to ship.
	for (const p of REQUIRED_PACKAGES) {
		fs.rmSync(path.join(vendor, 'packages', p, 'lib'), { recursive: true, force: true })
	}

	// The engine's own `build` script also builds its VS Code extension and playground, neither of
	// which this action uses. What those two depend on is the library compile, which the engine
	// declares as `build:packages` — but only as a wireit node, not as an npm script, so
	// `pnpm run build:packages` does not exist. Its command is invoked directly instead.
	//
	// Directly, and not through `pnpm exec`: pnpm waits on the compiler and, when the compiler dies
	// from a signal, reports that as its own exit status 1 with no signal at all. Measured, with
	// the real compiler killed mid-build: `pnpm exec tsgo` is observed as `status 1, signal null`,
	// while the same kill on the binary below is observed as `status null, signal SIGKILL`. The
	// wrapper is the whole difference between a crash that fails the build and one that looks like
	// an ordinary failed compile. Nothing is lost by dropping it — pnpm only adds `node_modules/.bin`
	// to `PATH`, and this is that path — and the direct run was checked to produce the same status
	// and the same 104 diagnostics.
	const compiler = path.join(vendor, 'node_modules', '.bin', 'tsgo')
	if (!fs.existsSync(compiler)) {
		console.error(`\nThe compiler is missing at ${compiler}; the install above did not complete.`)
		process.exit(1)
	}
	const { status, abnormal, output } = runCapturing(compiler, ['-b', 'packages'])
	process.stdout.write(output)

	// Checked before the diagnostics and independently of them. A process that did not finish
	// normally printed however much it managed to, and a tolerable diagnostic in that fragment
	// says nothing about the ones that never made it out.
	if (abnormal !== undefined) {
		console.error(`\nThe engine did not compile: ${abnormal}`)
		process.exit(1)
	}

	const { tolerated, fatal } = classifyBuildOutput(output)
	if (fatal.length > 0) {
		console.error(`\nThe engine did not compile. ${fatal.length} diagnostic(s) are not the`)
		console.error('known test-self-reference or unused-package failures:\n')
		for (const line of fatal.slice(0, 20)) {
			console.error(`  ${line}`)
		}
		if (fatal.length > 20) {
			console.error(`  ... and ${fatal.length - 20} more`)
		}
		process.exit(1)
	}
	if (status !== 0 && tolerated.length === 0) {
		console.error(`\nThe compiler exited ${status} without reporting a diagnostic.`)
		process.exit(1)
	}
	if (tolerated.length > 0) {
		console.log(
			`\n(${tolerated.length} diagnostic(s) tolerated: test files and packages this action `
				+ 'does not use)',
		)
	}

	const missing = REQUIRED_PACKAGES.filter((p) =>
		!fs.existsSync(path.join(vendor, 'packages', p, 'lib', 'index.js'))
	)
	if (missing.length > 0) {
		console.error(
			`\nEngine build finished but these packages produced no lib/: ${missing.join(', ')}`,
		)
		process.exit(1)
	}

	const sha = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: vendor, encoding: 'utf8' }).trim()
	console.log(`\nEngine built. vendor/Spyglass at ${sha}`)
}

// Importable for testing without running a build.
if (process.argv[1] && path.resolve(process.argv[1]) === url.fileURLToPath(import.meta.url)) {
	main()
}
