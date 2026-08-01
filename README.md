# tsb-spyglass-linter

A GitHub Action that statically analyzes a Minecraft datapack using the
[Spyglass](https://github.com/SpyglassMC/Spyglass) v4 engine, reporting every diagnostic the
editor would show and failing the run only on errors that are new.

It replaces [datapack-linter](https://github.com/ChenCMD/datapack-linter), which drives the
previous-generation language server (Datapack Helper Plus v3).

## Usage

```yaml
- uses: actions/checkout@v5

- uses: EllaCoat/tsb-spyglass-linter@v1
```

The action analyzes the whole corpus on every run. There is no incremental mode: the engine
completes a 2000-file pack in about half a minute, and the incremental machinery in the tool this
replaces was bypassed in practice more than a hundred times a year.

### Inputs

| Input | Default | Meaning |
|---|---|---|
| `project-root` | `.` | Directory holding `spyglass.json` |
| `baseline-path` | `.github/tsb-spyglass-baseline.json` | Known errors, relative to `project-root` |
| `mode` | `check` | `check`, `write-baseline-candidate`, or `shadow` |
| `cache-root` | platform default | Engine cache (vanilla data, symbol tables) |
| `json-report` | — | Write a machine-readable report to this path |

### What fails the run

Only errors absent from the baseline. Warnings, information, and hints are reported and never fail
it. A missing or malformed baseline, a cancelled analysis, or an initializer failure fails the run
as an infrastructure problem rather than a diagnostic one — a run that analyzed nothing must not
look like a run that found nothing.

## Baseline

Errors already present in a corpus are recorded in a baseline file so that the action can be
adopted without fixing them first. An entry is matched by its file path, message, and a hash of the
local source context — deliberately not by line number, so that inserting a line above a known
error does not turn it into a new one.

Generate a candidate with `mode: write-baseline-candidate`, review it, and commit it as the
baseline. The candidate is never written over the baseline automatically.

## Development

The engine is consumed as a pinned submodule and inlined into a single committed `dist/index.js`;
consumers never install anything.

```sh
git submodule update --init --recursive
pnpm install
pnpm run build:engine   # builds vendor/Spyglass
pnpm run build          # bundles dist/index.js
```

`pnpm run check-dist` rebuilds and fails if the committed bundle is stale.

The engine requires Node >= 22.15.0, so the action runs on the `node24` runtime.

Two version pins are deliberate. pnpm is held at 10.15.0 because pnpm 11 rejects the engine
submodule's lockfile (`ERR_PNPM_TRUST_DOWNGRADE`), and regenerating that lockfile would mean
changing the engine repository. There is no ESLint setup: `typescript-eslint` does not support
TypeScript 7 yet, and the type checker under `strict` covers what matters here.
