/////////////////////////////////////////////////
/// <reference types="@types/dom-chromium-ai" />

import { hasꓽtodo__inference } from "../01-ontology/session/index.ts"

export function createꓽstoreⵧactive(
	initialArg: Immutable<StateLib.Paramsⳇcreate> = {},
): SyncStoreFns<StateLib.State, ActionⳇAny> {
	console.log("createꓽstoreⵧactive()…")
	const store = createꓽstore(initialArg)

	//////////// init
	let last_line_inferred__uid = "null"
	const llm = ((): LanguageModel => {
		const state = store.getSnapshot()

		// wrong TODO fix later
		const last_line = StateLib.getꓽcontent__lineⵧlast(state)
		if (last_line) {
			last_line_inferred__uid = last_line.uid
		}

		const llm = createꓽChromeBuiltinAISession(toꓽChromeBuiltInPrompt(state))

		return llm
	})()

	//////////// interceptions

	store.subscribe(() => {
		const state = store.getSnapshot()

		if (StateLib.hasꓽtodo__inference(state)) {
			console.log("initiating inference...")
			store.dispatch({
				_type: "declareꓽinference_starting",
				last_user_content__uid: StateLib.getꓽcontent__lineⵧlast(state)!.uid,
			} satisfies ActionⳇAny)
		}
	})

	// intercept this one
	/*function dispatch(action: Immutable<ActionⳇAny>): void {
		// XXX
		return store.dispatch(action)
	}*/

	/////////////////////////////////////////////////

	return {
		...store,

		//dispatch,
	}
}

/////////////////////////////////////////////////

// MUST be called from a user interaction (ex. click handler)
// or ~"cannot initiate without a user gesture" when the model needs downloading
export async function createꓽChromeBuiltinAISession(
	initialPrompts: LanguageModelCreateOptions["initialPrompts"] = [],
): Promise<LanguageModel | undefined> {
	if (!globalThis.LanguageModel) return undefined // SSR or unsupported browser

	const core_options: LanguageModelCreateCoreOptions = {
		// https://developer.chrome.com/docs/ai/prompt-api#add_expected_input_and_output
		expectedInputs: [
			{
				type: "text",
				languages: ["en"],
			},
			{
				type: "audio",
			},
			{
				type: "image",
			},
		],
		expectedOutputs: [
			// only text is supported as of 2026/12
			{
				type: "text",
				languages: ["en"],
			},
			{ type: "tool-call" }, // from error msg, not in type as of 2026/12
		],
		tools: [
			//LanguageModelTool[];
			{
				name: "get_weather",
				description: "Get current weather for a city.",
				inputSchema: {
					type: "object",
					properties: {
						city: { type: "string", description: "City name" },
					},
					required: ["city"],
				},
				execute: async (...args) => {
					console.log("Tool called!", args)
					return "maybe sunny"
				},
			},
		],
	}

	const create_options: LanguageModelCreateOptions = {
		...core_options,

		//signal?: AbortSignal;
		monitor(m) {
			m.addEventListener("downloadprogress", (e) => {
				console.log(`Downloaded ${e.loaded * 100}%`)
			})
		},

		initialPrompts,
	}

	console.log("creating a model with", create_options)

	return LanguageModel.create(create_options)
}

function toꓽChromeBuiltInPrompt(state: Immutable<StateLib.State>): LanguageModelCreateOptions["initialPrompts"] {
	const ǃ = assert_from({ toꓽChromeBuiltInPrompt })

	return state.content
		.map((line, index) => {
			ǃ.forⵧvalue({ line }).ensure(line.content.text)

			switch (line.role) {
				case "system": {
					return {
						role: "system",
						content: {
							type: "text",
							value: line.text,
						},
					} satisfies LanguageModelMessage
				}
				case "user": {
					return {
						role: "user",
						content: {
							type: "text",
							value: line.text,
						},
					} satisfies LanguageModelMessage
				}
				case "assistant": {
					return {
						role: "assistant",
						content: {
							type: "text",
							value: line.text,
						},
					} satisfies LanguageModelMessage
				}

				default:
					assertⵧnever_reached({ line }, { discriminant: `[${index}].role` })
			}
		})
		.filter((l) => !!l)
}

/////////////////////////////////////////////////

import type { LanguageModel, LanguageModelCreateOptions, LanguageModelMessage } from "@types/dom-chromium-ai"

import { assert_from, assertⵧnever_reached, assert } from "@monorepo-private/assert"
import { type SyncStoreFns } from "@monorepo-private/sync-store"
import type { Immutable } from "@monorepo-private/ts--types"

import * as StateLib from "../01-ontology/session/index.ts"
import { type ActionⳇAny } from "../10-interface/l1-actions/index.ts"
import { createꓽstore } from "../10-interface/l2-reducer/index.ts"
