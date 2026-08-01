#!/usr/bin/env node
/**
 * Verify that the committed `dist/index.js` matches what the current source and pinned engine
 * produce.
 *
 * The action runs the committed bundle, not the source, so a stale `dist/` means the repository
 * and its published behavior have diverged. CI runs this to catch a source change that was pushed
 * without rebuilding.
 */
import { execFileSync } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import url from 'node:url'

const root = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..')
const outfile = path.join(root, 'dist', 'index.js')

if (!fs.existsSync(outfile)) {
	console.error('dist/index.js is missing. Run: pnpm run build')
	process.exit(1)
}

const sha256 = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')
const before = sha256(outfile)

console.log('Rebuilding to compare against the committed bundle...')
execFileSync(process.execPath, [path.join(root, 'scripts', 'build.mjs')], {
	cwd: root,
	stdio: 'inherit',
})

const after = sha256(outfile)

if (before === after) {
	console.log(`\ndist/index.js is up to date (sha256 ${after.slice(0, 16)}...)`)
	process.exit(0)
}

console.error(
	`\ndist/index.js is stale.\n`
		+ `  committed: ${before}\n`
		+ `  rebuilt:   ${after}\n\n`
		+ 'Run "pnpm run build" and commit the result.',
)
process.exit(1)
