#!/usr/bin/env node
/**
 * Bundle the action into a single committed JS file.
 *
 * A GitHub Action runs exactly the file named by `action.yml` — there is no install step and no
 * `node_modules` beside it on the runner — so everything the engine needs has to be inlined here.
 *
 * Two constraints are not obvious from the output:
 *
 * - **CJS, not ESM.** Some transitive dependencies are CommonJS; `decompress`, which java-edition
 *   uses to unpack the vanilla datapack tarball, is one. In an ESM bundle esbuild can only stub
 *   `require`, so the first `require('path')` from those modules throws
 *   "Dynamic require of "path" is not supported" before any analysis begins.
 * - **`@spyglassmc/*` is resolved by a plugin.** The engine is a pnpm workspace, so those packages
 *   are linked into each member's own `node_modules` and never into the root one. Node resolution
 *   from this repository's `src/` therefore finds nothing, while the engine's internal
 *   cross-package imports resolve normally. Mapping the scope onto `vendor/Spyglass/packages/*`
 *   covers both, and keeps the unpublished packages out of `package.json`.
 */
import { execFileSync } from 'node:child_process'
import * as esbuild from 'esbuild'
import fs from 'node:fs'
import { builtinModules } from 'node:module'
import path from 'node:path'
import url from 'node:url'

const root = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..')
const vendor = path.join(root, 'vendor', 'Spyglass')
const distDir = path.join(root, 'dist')
const outfile = path.join(distDir, 'index.js')

if (!fs.existsSync(path.join(vendor, 'packages', 'core', 'lib', 'index.js'))) {
	console.error('The engine is not built. Run: pnpm run build:engine')
	process.exit(1)
}

const engineSha = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: vendor, encoding: 'utf8' })
	.trim()
const actionVersion = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version

fs.rmSync(distDir, { recursive: true, force: true })
fs.mkdirSync(distDir, { recursive: true })

/** Maps the `@spyglassmc/*` scope onto the submodule's built output. */
const engineResolver = {
	name: 'spyglass-engine',
	setup(build) {
		build.onResolve({ filter: /^@spyglassmc\// }, (args) => {
			const rest = args.path.slice('@spyglassmc/'.length)
			const slash = rest.indexOf('/')
			const pkg = slash === -1 ? rest : rest.slice(0, slash)
			// A bare specifier means the package entry point; anything else is a subpath into the
			// same built output, e.g. `@spyglassmc/core/lib/nodejs.js`.
			const subpath = slash === -1 ? 'lib/index.js' : rest.slice(slash + 1)
			return { path: path.join(vendor, 'packages', pkg, subpath) }
		})
	},
}

const result = await esbuild.build({
	entryPoints: [path.join(root, 'src', 'index.ts')],
	bundle: true,
	platform: 'node',
	target: 'node24',
	format: 'cjs',
	outfile,
	metafile: true,
	packages: 'bundle',
	plugins: [engineResolver],
	define: {
		'__ENGINE_SHA__': JSON.stringify(engineSha),
		'__ACTION_VERSION__': JSON.stringify(actionVersion),
	},
	logLevel: 'info',
})

// The root package is `type: module`, so `.js` here would otherwise be read as ESM.
fs.writeFileSync(path.join(distDir, 'package.json'), JSON.stringify({ type: 'commonjs' }) + '\n')
fs.writeFileSync(
	path.join(distDir, 'metafile.json'),
	JSON.stringify(result.metafile, null, '\t') + '\n',
)

const builtins = new Set([...builtinModules, ...builtinModules.map((m) => `node:${m}`)])
const external = new Set()
for (const info of Object.values(result.metafile.inputs)) {
	for (const imp of info.imports ?? []) {
		// A glob specifier reaches the metafile as "external" even when esbuild expanded it and
		// inlined every match, which is what happens to the engine's locale table
		// (`import(`./locales/${code}.json`)`). Those matches are verifiable in `inputs`, so the
		// check below is what decides, not this flag.
		if (imp.external && !builtins.has(imp.path) && !imp.path.includes('*')) {
			external.add(`${imp.kind} ${imp.path}`)
		}
	}
}

const localeInputs = Object.keys(result.metafile.inputs)
	.filter((k) => k.includes('/locales/') && k.endsWith('.json'))

const problems = []
if (external.size > 0) {
	problems.push(`unresolved external imports: ${[...external].join(', ')}`)
}
const extraOutputs = Object.keys(result.metafile.outputs)
	.filter((o) => !o.endsWith('index.js') && !o.endsWith('index.js.map'))
if (extraOutputs.length > 0) {
	problems.push(`extra output chunks: ${extraOutputs.join(', ')}`)
}
if (localeInputs.length === 0) {
	problems.push('no locale JSON was inlined; messages would fail to load at runtime')
}

const size = fs.statSync(outfile).size
console.log(`\nbundle:  ${(size / 1024 / 1024).toFixed(2)} MiB`)
console.log(`engine:  ${engineSha}`)
console.log(`locales: ${localeInputs.length} inlined`)

if (problems.length > 0) {
	console.error('\nBundle is not self-contained:')
	for (const p of problems) {
		console.error('  - ' + p)
	}
	process.exit(1)
}
console.log('\nBundle is self-contained.')
