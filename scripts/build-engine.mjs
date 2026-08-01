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
import { execFileSync } from 'node:child_process'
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
export function classifyBuildOutput(output, requiredPackages = REQUIRED_PACKAGES) {
	const tolerated = []
	const fatal = []
	for (const raw of output.split('\n')) {
		const line = raw.trim()
		if (!/\berror TS\d+:/.test(line)) {
			continue
		}
		const file = DIAGNOSTIC.exec(line)?.groups?.file.split('\\').join('/')
		if (file === undefined) {
			// A diagnostic with no file attached is a whole-project failure — a missing tsconfig
			// reference, a project skipped because its dependency failed — never a per-file one.
			fatal.push(line)
			continue
		}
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

function run(command, args) {
	console.log(`\n$ ${command} ${args.join(' ')}  (in vendor/Spyglass)`)
	execFileSync(command, args, { cwd: vendor, stdio: 'inherit' })
}

/** Same, but the output is needed for {@link classifyBuildOutput} rather than only for a human. */
function runCapturing(command, args) {
	console.log(`\n$ ${command} ${args.join(' ')}  (in vendor/Spyglass)`)
	try {
		const stdout = execFileSync(command, args, {
			cwd: vendor,
			encoding: 'utf8',
			stdio: ['ignore', 'pipe', 'pipe'],
		})
		return { status: 0, output: stdout }
	} catch (e) {
		return { status: e.status ?? 1, output: `${e.stdout ?? ''}${e.stderr ?? ''}` }
	}
}

function main() {
	if (!fs.existsSync(path.join(vendor, 'package.json'))) {
		console.error(
			`The Spyglass submodule is missing at ${vendor}.\n`
				+ 'Run: git submodule update --init --recursive',
		)
		process.exit(1)
	}

	run('pnpm', ['install', '--frozen-lockfile'])

	// The engine's own `build` script also builds its VS Code extension and playground, neither of
	// which this action uses. What those two depend on is the library compile, which the engine
	// declares as `build:packages` — but only as a wireit node, not as an npm script, so
	// `pnpm run build:packages` does not exist. Its command is invoked directly instead.
	const { status, output } = runCapturing('pnpm', ['exec', 'tsgo', '-b', 'packages'])
	process.stdout.write(output)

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
		// Non-zero with nothing to attribute it to: a crash, a missing tool, an out-of-memory kill.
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
