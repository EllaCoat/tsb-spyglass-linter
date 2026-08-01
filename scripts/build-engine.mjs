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

if (!fs.existsSync(path.join(vendor, 'package.json'))) {
	console.error(
		`The Spyglass submodule is missing at ${vendor}.\n`
			+ 'Run: git submodule update --init --recursive',
	)
	process.exit(1)
}

function run(command, args, { tolerateFailure = false } = {}) {
	console.log(`\n$ ${command} ${args.join(' ')}  (in vendor/Spyglass)`)
	try {
		execFileSync(command, args, { cwd: vendor, stdio: 'inherit' })
	} catch (e) {
		if (!tolerateFailure) {
			throw e
		}
		console.log(`\n(exit ${e.status}; continuing — the check below decides)`)
	}
}

run('pnpm', ['install', '--frozen-lockfile'])
// The engine's own `build` script also builds its VS Code extension and playground, neither of
// which this action uses. What those two depend on is the library compile, which the engine
// declares as `build:packages` — but only as a wireit node, not as an npm script, so
// `pnpm run build:packages` does not exist. Its command is invoked directly instead.
//
// That compile covers each package's `test/` as well, and those files import their own package by
// name (`@spyglassmc/core` from inside `packages/core/test/`). pnpm does not link a package into
// itself and the engine declares no `exports`, so the self-references do not resolve and the
// compile exits non-zero while still emitting every `lib/` this action needs. Rather than treat
// that as a build failure — the fix would have to land in the engine repository, which is pinned
// and out of scope here — the emitted output is what gets verified.
run('pnpm', ['exec', 'tsgo', '-b', 'packages'], { tolerateFailure: true })

const required = [
	'core',
	'java-edition',
	'json',
	'locales',
	'mcdoc',
	'mcfunction',
	'nbt',
	'tsb-imp-doc',
]
const missing = required.filter((p) =>
	!fs.existsSync(path.join(vendor, 'packages', p, 'lib', 'index.js'))
)
if (missing.length > 0) {
	console.error(`\nEngine build finished but these packages produced no lib/: ${missing.join(', ')}`)
	process.exit(1)
}

const sha = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: vendor, encoding: 'utf8' }).trim()
console.log(`\nEngine built. vendor/Spyglass at ${sha}`)
