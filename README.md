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

### Outputs

`new-errors`, `known-errors`, `stale-baseline-entries`, `warnings`, `information`,
`analyzed-files`, `total-files`, `unanalyzed-files`, `duration-ms`. Every diagnostic is printed to
the step log as `path:line:column severity message`; the job summary carries counts only, and
`json-report` writes the result as JSON when a later step needs to read it.

Files the corpus walk found but the analysis did not cover are broken down by reason: a Spyglass
configuration file, never published, a checker that threw, or a check that never ran. They do not
mean the same thing — one is routine and the rest say diagnostics are missing — and a single count
lets one hide another. The step log names up to 50 of them with their URIs, the job summary carries
one count per reason, and `json-report` lists up to 1000 under `coverage`, with `unanalyzedOmitted`
stating how many were left out. An unanalyzed file is reported and the run still passes; a breakdown
that disagrees with the engine's own counts is an infrastructure failure, because the action can no
longer say which files went unchecked.

Errors and warnings become GitHub annotations — new errors as `error`, errors already in the
baseline as `notice`. Information and hints are not annotated: one corpus reports 777 of them and
the pull request UI would show nothing else.

### What fails the run

Only errors absent from the baseline. Warnings, information, and hints are reported and never fail
it.

A run that could not analyze the corpus fails as an infrastructure problem instead, and does so in
every mode, including the two that never fail on diagnostics — a run that analyzed nothing must not
look like a run that found nothing, and a baseline candidate built from a partial run would record
a fraction of the real errors and hide the rest for good. That covers:

- a cancelled analysis, or an initializer that threw;
- **an analysis that covered no files at all**, checked as a count rather than as a difference:
  a corpus walk that comes back empty makes `total - analyzed` zero as well, so every threshold
  phrased as a difference passes;
- an error-level line from the engine — a dependency that failed to download is only ever reported
  this way, and the run then checks the corpus against an empty world. The one exception is a
  failure to *save* the engine cache, which happens after every diagnostic has been published and
  costs the next run its warm start and nothing else;
- a baseline that is missing or unreadable in `check` mode, including one written by an older
  version of this action;
- a baseline candidate that could not be written, or a report or output that could not be
  published. The report, the summary and the outputs are attempted independently so that one
  failure does not cost the others, but any of them failing still fails the run.

## Baseline

The baseline is a list of the errors a corpus already has, so that the action can be adopted
without fixing them first. That list is the only thing about your corpus the file records; the rest
of it is the metadata described at the end of this section.

Run the action once with `mode: write-baseline-candidate`, review the candidate it writes to
`<baseline-path>.candidate.json`, and commit it as the baseline. The candidate is never written
over the baseline itself: an automatic overwrite would let a run that introduced errors record them
as acceptable.

An entry is matched by its file path, message, and a hash of the local source context —
deliberately not by line number, so that inserting a line above a known error does not turn it into
a new one. The same error occurring several times in one file is recorded once with a count, and
only occurrences past that count are new.

Entries that no longer correspond to a reported error are listed as stale so the file can be
trimmed. They never fail a run — an error that was fixed is not a reason to go red.

The engine commit the baseline was recorded with is stored for diagnosis, but a different engine
does not invalidate the file; discarding every entry on an engine bump would defeat the purpose.
The file does state its own schema version, and one this action cannot read is rejected rather than
migrated. Which way the mismatch goes decides what to do about it: an older file is replaced by
regenerating it the same way it was made in the first place, and a newer one means the action is
the part that needs updating.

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

**Run these one at a time.** `build:engine` deletes the engine's `lib/` before compiling, so that
what remains afterwards is provably the output of that run rather than something an earlier build
left behind. A `build`, `check-dist` or `typecheck` running concurrently in the same checkout would
read that directory while it is being replaced, and could pick up a mix of old and new output. The
CI workflow is serial; if that ever changes, this needs a lock or a staging directory rather than
an in-place delete.

### Running it outside a workflow

The bundle detects `GITHUB_ACTIONS` and falls back to plain stdout, so the same file produces a
baseline candidate on a developer's machine. Inputs are read from command-line flags named after
`action.yml`, and from the runner's `INPUT_*` environment variables when a flag is absent.

```sh
node dist/index.js --project-root ../TheSkyBlessing --mode write-baseline-candidate
node dist/index.js --project-root ../TheSkyBlessing --mode check --json-report report.json
```

Analysis of a 2000-file pack takes roughly a minute against a warm cache, and several more the
first time, while the vanilla data is downloaded.

The engine requires Node >= 22.15.0, so the action runs on the `node24` runtime.

Two version pins are deliberate. pnpm is held at 10.15.0 because pnpm 11 rejects the engine
submodule's lockfile (`ERR_PNPM_TRUST_DOWNGRADE`), and regenerating that lockfile would mean
changing the engine repository. There is no ESLint setup: `typescript-eslint` does not support
TypeScript 7 yet, and the type checker under `strict` covers what matters here.
