import { InputError, readInputs } from './inputs.js'
import { createReporter } from './reporter.js'
import { run } from './run.js'

async function main(): Promise<void> {
	const reporter = createReporter(process.env)

	let inputs
	try {
		inputs = readInputs(process.argv.slice(2), process.env)
	} catch (e) {
		reporter.fail(
			e instanceof InputError ? `Invalid input: ${e.message}` : `Invalid input: ${String(e)}`,
		)
		return
	}

	try {
		await run(inputs, reporter, process.env)
	} catch (e) {
		// `run` reports every failure it anticipates and returns an outcome. Reaching here means
		// the action itself broke, which is still an infrastructure failure and must not end in a
		// green run.
		reporter.fail(
			`The analysis did not produce a usable result: ${
				e instanceof Error ? (e.stack ?? e.message) : String(e)
			}`,
		)
	}
}

// Top-level await is unavailable in the CommonJS bundle the action ships as.
void main()
