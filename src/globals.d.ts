/**
 * Values `scripts/build.mjs` substitutes at bundle time through esbuild's `define`.
 *
 * They are compile-time constants rather than reads of `package.json` or `git` at runtime: the
 * action ships as a single file with neither the repository nor the submodule beside it.
 */

/** The commit of `vendor/Spyglass` the bundle was built from. */
declare const __ENGINE_SHA__: string

/** The `version` field of this repository's `package.json`. */
declare const __ACTION_VERSION__: string
