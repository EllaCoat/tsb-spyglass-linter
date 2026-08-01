import * as actions from '@actions/core'

export type AnnotationLevel = 'error' | 'warning' | 'notice'

export interface Annotation {
	level: AnnotationLevel
	/** Single-line, already escaped. */
	message: string
	/** Path relative to the workspace root, which is what GitHub resolves annotations against. */
	file: string
	/** One-based, as GitHub expects. */
	line: number
	column: number
	endLine: number
	endColumn: number
	title: string | undefined
}

export interface SummaryRow {
	label: string
	value: string
}

export interface Summary {
	heading: string
	rows: readonly SummaryRow[]
	/** Free-form lines below the table: failures, warnings about the baseline, and so on. */
	notes: readonly string[]
}

export interface Reporter {
	progress(phase: string, done: number, total: number): void
	log(text: string): void
	annotate(annotation: Annotation): void
	setOutput(name: string, value: string): void
	writeSummary(summary: Summary): Promise<void>
	fail(message: string): void
}

export function createReporter(env: NodeJS.ProcessEnv): Reporter {
	// Presence of the variable, not its value: it is what tells a run inside a workflow apart from
	// the same bundle invoked by hand to produce a baseline candidate.
	const onActions = env['GITHUB_ACTIONS'] !== undefined && env['GITHUB_ACTIONS'] !== ''
	return onActions ? new GitHubReporter(env) : new PlainReporter()
}

class GitHubReporter implements Reporter {
	readonly #env: NodeJS.ProcessEnv

	constructor(env: NodeJS.ProcessEnv) {
		this.#env = env
	}

	progress(phase: string, done: number, total: number): void {
		actions.info(`[${phase}] ${done}/${total}`)
	}

	log(text: string): void {
		actions.info(text)
	}

	annotate(annotation: Annotation): void {
		const properties: actions.AnnotationProperties = {
			file: annotation.file,
			startLine: annotation.line,
			endLine: annotation.endLine,
			...(annotation.line === annotation.endLine
				// GitHub rejects a column on a multi-line annotation, and drops the whole
				// annotation rather than just the column when it sees one.
				? { startColumn: annotation.column, endColumn: annotation.endColumn }
				: {}),
			...(annotation.title !== undefined ? { title: annotation.title } : {}),
		}
		switch (annotation.level) {
			case 'error':
				actions.error(annotation.message, properties)
				return
			case 'warning':
				actions.warning(annotation.message, properties)
				return
			case 'notice':
				actions.notice(annotation.message, properties)
				return
		}
	}

	setOutput(name: string, value: string): void {
		actions.setOutput(name, value)
	}

	async writeSummary(summary: Summary): Promise<void> {
		// A workflow can run this action through a runner that does not provide a summary file;
		// writing then throws, which would turn a completed analysis into a crash.
		if (!this.#env['GITHUB_STEP_SUMMARY']) {
			return
		}
		actions.summary.addHeading(summary.heading, 2)
		actions.summary.addTable([
			[{ data: 'Metric', header: true }, { data: 'Value', header: true }],
			...summary.rows.map((row) => [row.label, row.value]),
		])
		for (const note of summary.notes) {
			actions.summary.addRaw(note, true)
		}
		await actions.summary.write()
	}

	fail(message: string): void {
		actions.setFailed(message)
	}
}

class PlainReporter implements Reporter {
	progress(phase: string, done: number, total: number): void {
		process.stdout.write(`[${phase}] ${done}/${total}\n`)
	}

	log(text: string): void {
		process.stdout.write(`${text}\n`)
	}

	annotate(annotation: Annotation): void {
		// The plain equivalent of a GitHub annotation: without it, a local run could not tell a new
		// error from a known one, since the diagnostic listing carries severity but not state.
		process.stdout.write(
			`${annotation.level} ${annotation.file}:${annotation.line}:${annotation.column} `
				+ `${annotation.message}\n`,
		)
	}

	setOutput(name: string, value: string): void {
		process.stdout.write(`output ${name}=${value}\n`)
	}

	async writeSummary(summary: Summary): Promise<void> {
		const width = Math.max(...summary.rows.map((row) => row.label.length))
		process.stdout.write(`\n${summary.heading}\n`)
		for (const row of summary.rows) {
			process.stdout.write(`  ${row.label.padEnd(width)}  ${row.value}\n`)
		}
		for (const note of summary.notes) {
			process.stdout.write(`  ${note}\n`)
		}
	}

	fail(message: string): void {
		process.exitCode = 1
		process.stderr.write(`\nFAILED: ${message}\n`)
	}
}
