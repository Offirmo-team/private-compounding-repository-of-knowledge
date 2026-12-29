/////////////////////////////////////////////////
/// <reference types="@types/dom-chromium-ai" />

/////////////////////////////////////////////////

import type { SessionⳇLine } from "@aiui/ontology/session"

type StoreType = ReturnType<typeof createꓽstore>
export function add_interactivity(store: StoreType): ReturnType<StoreType["subscribe"]> {
	console.log("add_interactivity()…")

	//////////// state
	let last_line_inferred__uid = ""

	//////////// init
	const tools: LanguageModelTool[] = [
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
	]

	const ↆllm = (() => {
		// prep, specific to built-in AI https://developer.chrome.com/docs/ai/built-in-ai-dos-donts#prepare_the_model_at_a_reasonable_time
		const state = store.getSnapshot()

		// wrong TODO fix later
		const last_line = StateLib.getꓽcontent__lineⵧlast(state)
		if (last_line) {
			last_line_inferred__uid = last_line.uid
		}

		const initialPrompts = toꓽChromeBuiltInPrompt(state.content)
		return createꓽChromeBuiltinAISession({ tools, initialPrompts })
	})()

	//////////// interceptions

	const unsubscribe = store.subscribe(async function react_to_store_updates() {
		const ǃ = assert_from({ react_to_store_updates })

		let state = store.getSnapshot()
		console.log("interactivity snooping state update:", { state })

		if (StateLib.hasꓽtodo__inference(state) && !state.in_progressⵧinference) {
			console.log("initiating inference...")

			const uninferred_content = StateLib.getꓽcontent__after(state, last_line_inferred__uid)
			const last_line_1 = uninferred_content.at(-1)!
			const last_included_line__uid = last_line_1.uid

			store.dispatch({
				_type: "declareꓽinference_starting",
				last_included_line__uid,
			} satisfies Actionⳇdeclareꓽinference_starting)

			state = store.getSnapshot()
			const placeholder_response_line = StateLib.getꓽcontent__lineⵧlast(state)!

			const llm = await ↆllm
			const input = toꓽChromeBuiltInPrompt(uninferred_content)
			console.log("inferring…", { llm, uninferred_content, input })
			const ↆresponse_raw = llm.prompt(input)

			const response_raw = await ↆresponse_raw
			console.log("inferred (raw):", response_raw)
			// response comes in wildly different shapes 😅
			const response = ((response_raw: any): SessionⳇLine["content"] => {
				if (Array.isArray(response_raw)) {
					ǃ.forⵧvalue({ response_raw }).ensure(
						response_raw.length === 1,
						`response array should have size 1 (or not supported)`,
					)

					response_raw = response_raw[0]
				}

				if (typeof response_raw === "string") {
					return {
						text: response_raw,
					}
				}

				if ("type" in response_raw && "value" in response_raw) {
					if (response_raw.type === "tool-call") {
						// some object not stringifiable
						const { callId, name, ...rest } = response_raw.value
						console.log(rest)
						return {
							"tool-call--request": { uid: callId, name, args: response_raw.value.arguments },
						}
					}
					return {
						[response_raw.type]: response_raw.value,
					}
				}

				console.warn(`can't parse inferred result:`, { response_raw })
				return {
					text: `??? ERROR ${response_raw}`,
				}
			})(response_raw)

			last_line_inferred__uid = last_included_line__uid
			store.dispatch({
				_type: "declareꓽinference_result",
				response_line__uid: placeholder_response_line?.uid,
				response,
			} satisfies Actionⳇdeclareꓽinference_result)
		}

		if (StateLib.hasꓽtodo__tool_call(state) && !state.in_progressⵧtool_call) {
			console.log("initiating tool call...")

			const call_line = StateLib.getꓽcontent__lineⵧlast(state)!
			console.log("TODO tool call", call_line.content["tool-call--request"])
			const { name, args, uid } = call_line.content["tool-call--response"]
			const result = (() => {
				if (!tools[name]) {
					return {
						type: "text",
						value: "unknown tool",
					}
				}

				const raw = tools[name].execute(...args)
				if (typeof raw === "string") {
					return {
						type: "text",
						value: raw,
					}
				}

				return {
					type: "object",
					value: raw,
				}
			})()

			store.dispatch({
				_type: "declareꓽtoolᐧcall_result",
				response_line__uid: call_line.uid,
				result: {
					"tool-result": {
						uid,
						name,
						result,
					},
				},
			} satisfies Actionⳇdeclareꓽinference_result)
		}
	})

	return async () => {
		console.log("cleaning up resources")
		unsubscribe()
		;(await ↆllm).destroy()
	}
}

/////////////////////////////////////////////////

// MUST be called from a user interaction (ex. click handler)
// or ~"cannot initiate without a user gesture" when the model needs downloading
export async function createꓽChromeBuiltinAISession({
	tools = [],
	initialPrompts = [],
}: {
	tools: LanguageModelTool[]
	initialPrompts: LanguageModelCreateOptions["initialPrompts"]
}): Promise<LanguageModel | undefined> {
	if (typeof LanguageModel === "undefined") return undefined // SSR or unsupported browser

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
			// not documented but working if powerful computer => good model
			{ type: "tool-call" }, // not in type as of 2026/12
		],
		tools,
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

function toꓽChromeBuiltInPrompt(
	content: Immutable<StateLib.State["content"]>,
): LanguageModelCreateOptions["initialPrompts"] {
	const ǃ = assert_from({ toꓽChromeBuiltInPrompt })

	return content
		.map((line, index) => {
			ǃ.forⵧvalue({ line }).ensure(line.content.text)

			switch (line.role) {
				case "system":
					break
				case "user":
					break
				case "assistant":
					break
				default:
					assertⵧnever_reached({ line }, { discriminant: `[${index}].role` })
			}

			const result = {
				role: line.role,
				content: [],
			}

			Object.entries(line.content).forEach(([type, value]) => {
				if (type === "tool-call--request") {
					type = "tool-call"
				}

				result.content.push({ type, value })
			})

			return result
		})
		.filter((l) => !!l)
}

/////////////////////////////////////////////////

import * as StateLib from "@aiui/ontology/session"

import { assert_from, assertⵧnever_reached, assert } from "@monorepo-private/assert"
import { type SyncStoreFns } from "@monorepo-private/sync-store"
import type { Immutable } from "@monorepo-private/ts--types"

import {
	type ActionⳇAny,
	type Actionⳇdeclareꓽinference_result,
	type Actionⳇdeclareꓽinference_starting,
} from "../10-interface/l1-actions/index.ts"
import { createꓽstore } from "../10-interface/l2-reducer/index.ts"
