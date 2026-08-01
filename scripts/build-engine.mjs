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

function run(command, args) {
	console.log(`\n$ ${command} ${args.join(' ')}  (in vendor/Spyglass)`)
	execFileSync(command, args, { cwd: vendor, stdio: 'inherit' })
}

run('pnpm', ['install', '--frozen-lockfile'])
// `build` also builds the VS Code extension and the playground, neither of which this action
// uses, and the extension's build does not resolve its workspace imports in a fresh checkout.
// `build:packages` is the library compile those two depend on, and it is all that is needed here.
run('pnpm', ['run', 'build:packages'])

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
