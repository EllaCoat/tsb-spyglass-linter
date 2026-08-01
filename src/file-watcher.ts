import * as core from '@spyglassmc/core'

export interface StaticFileWatcherOptions {
	externals: core.Externals
	locations: readonly string[]
	logger: core.Logger
	predicate: (uri: string) => boolean
}

/**
 * The corpus only becomes visible to `analyzeProject()` through a `FileWatcher`:
 * `getTrackedFiles()` reads `watcher.watchedFiles`, and with no watcher installed it returns
 * dependency files alone — `analyzeProject()` then walks an empty list and reports
 * `totalFiles: 0`, `analyzedFiles: 0` and `cancelled: false`. That is the most dangerous failure
 * mode this action has: a run that analyzed nothing looks exactly like a clean run.
 *
 * The only implementation in the engine is `LspFileWatcher`, which is built on the LSP
 * `didChangeWatchedFiles` notification and therefore unavailable here. A CI run analyzes one
 * immutable checkout and never has to react to a change, so this keeps that class's enumeration —
 * `getAllFiles` filtered by the project's own exclusion rules — and drops the subscription along
 * with every incremental handler.
 */
export class StaticFileWatcher extends core.EventDispatcher<core.FileWatcherEventMap>
	implements core.FileWatcher
{
	readonly #externals: core.Externals
	readonly #locations: readonly string[]
	readonly #logger: core.Logger
	readonly #predicate: (uri: string) => boolean
	readonly #watchedFiles = new core.UriStore()

	constructor({ externals, locations, logger, predicate }: StaticFileWatcherOptions) {
		super()
		this.#externals = externals
		this.#locations = locations.map((uri) => core.normalizeUri(uri.toString()))
		this.#logger = logger
		this.#predicate = predicate
	}

	get watchedFiles(): core.UriStore {
		return this.#watchedFiles
	}

	async ready(): Promise<void> {
		for (const location of this.#locations) {
			try {
				for (const uri of await core.fileUtil.getAllFiles(this.#externals, location)) {
					if (this.#predicate(uri)) {
						this.#watchedFiles.add(uri)
					}
				}
			} catch (e) {
				// Mirrors `LspFileWatcher`: a location that does not exist is not fatal. Anything
				// else is, because it would silently shrink the analyzed file set.
				if (this.#externals.error.isKind(e, 'ENOENT')) {
					this.#logger.warn('[StaticFileWatcher#ready]', e)
				} else {
					throw e
				}
			}
		}
		this.emit('ready', undefined)
	}

	async close(): Promise<void> {}
}
