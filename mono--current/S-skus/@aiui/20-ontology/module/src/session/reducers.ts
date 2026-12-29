/////////////////////////////////////////////////

import { getꓽcontent__lineⵧlast } from "./selectors.ts"

export interface Paramsⳇcreate extends BaseReducerAction {
	initial_state?: undefined | Partial<State>
}
export function create({ initial_state, now_ms = getꓽUTC_timestamp‿ms() }: Immutable<Paramsⳇcreate>): Immutable<State> {
	let state: Immutable<State> = {
		schema_version: 0,
		revision: 0,
		timestamp_ms: now_ms, // NOTE non-deterministic
		last_user_investment_tms: 0, // nothing worth yet
		uid: generateꓽUUIDv4ⵧcrypto(), // NOTE non-deterministic but intentional, supposed to be created on the server and passed to the client
		name: `(unnammed)`, // TODO put date TODO auto update
		content: [],
		in_progressⵧinference: false,
		in_progressⵧtool_call: false,

		...initial_state,
	}

	return {
		...state,
		...state.content.map((line) => {
			if (line.status === "in-progress" || line.status === "ready") {
				// if we're (re)creating it means any processing was interrupted
				line = {
					...line,
					status: "interrupted",
				} satisfies SessionⳇLine
			}

			return line
		}),
	}
}

////////////

export interface Paramsⳇsetꓽname extends BaseReducerAction {
	name: string
}
export function setꓽname(
	state: Immutable<State>,
	{ now_ms = getꓽUTC_timestamp‿ms(), name }: Immutable<Paramsⳇsetꓽname>,
): Immutable<State> {
	if (state.name === name) return state

	return {
		...state,

		timestamp_ms: now_ms,
		last_user_investment_tms: now_ms,
		revision: state.revision + 1,

		name,
	}
}

////////////

export interface Paramsⳇprompt extends BaseReducerAction {
	text?: string
	mode?: "append" | "prompt" // append = add without prompting immediately. default = prompt. https://developer.chrome.com/docs/ai/prompt-api#append_messages
}
export function prompt(
	state: Immutable<State>,
	{ now_ms = getꓽUTC_timestamp‿ms(), text, mode = "prompt" }: Immutable<Paramsⳇprompt>,
): Immutable<State> {
	return {
		...state,
		timestamp_ms: now_ms,
		last_user_investment_tms: now_ms,
		revision: state.revision + 1,

		//in_progressⵧinference: true, NO!

		content: [
			...state.content,
			{
				timestamp_ms: now_ms,
				uid: generateꓽUUIDv4ⵧcrypto(),
				status: mode === "prompt" ? "ready" : "waiting",
				role: "user",
				content: {
					...(text && { text }),
				},
			},
		],
	}
}

////////////

export interface Paramsⳇdeclareꓽinference_starting extends BaseReducerAction {
	last_included_line__uid: SessionⳇLine["uid"]
}
export function declareꓽinference_starting(
	state: Immutable<State>,
	{ now_ms = getꓽUTC_timestamp‿ms(), last_included_line__uid }: Immutable<Paramsⳇdeclareꓽinference_starting>,
): Immutable<State> {
	const ǃ = assert_from({ declareꓽinference_starting })
	ǃ.require(!state.in_progressⵧinference, `an inference should not be already in progress`)

	let last_included_line_found = false

	return {
		...state,
		timestamp_ms: now_ms,
		revision: state.revision + 1, // does it count?

		in_progressⵧinference: true, // important

		content: [
			...state.content.map((line) => {
				if (line.role === "user" && line.status !== "processed" && !last_included_line_found) {
					line = {
						...line,
						status: "in-progress",
					} satisfies SessionⳇLine
				}

				if (line.uid === last_included_line__uid) last_included_line_found = true

				return line
			}),

			{
				timestamp_ms: now_ms,
				uid: generateꓽUUIDv4ⵧcrypto(),
				status: "in-progress",
				role: "assistant",
				content: {
					// empty for now
				},
			},
		],
	}
}

////////////

export interface Paramsⳇdeclareꓽinference_result extends BaseReducerAction {
	response_line__uid: SessionⳇLine["uid"]
	response: SessionⳇLine["content"]
}
export function declareꓽinference_result(
	state: Immutable<State>,
	{ now_ms = getꓽUTC_timestamp‿ms(), response_line__uid, response }: Immutable<Paramsⳇdeclareꓽinference_result>,
): Immutable<State> {
	const ǃ = assert_from({ declareꓽinference_result })
	ǃ.require(state.in_progressⵧinference, `an inference should have been declared in progress`)

	let response_line_found = false
	return {
		...state,
		timestamp_ms: now_ms,
		revision: state.revision + 1,

		in_progressⵧinference: false, // important

		content: [
			...state.content.map((line) => {
				if (!response_line_found && (line.status === "in-progress" || line.status === "ready")) {
					// line was included in the inference
					line = {
						...line,
						status: "processed",
					}
				}

				if (line.uid === response_line__uid) {
					response_line_found = true
					line = {
						...line,
						content: {
							...line.content,
							...response,
						},
					}
				}

				return line
			}),
		],
	}
}

////////////

export interface Paramsⳇdeclareꓽtoolᐧcall_starting extends BaseReducerAction {
	last_included_line__uid: SessionⳇLine["uid"]
}
export function declareꓽtoolᐧcall_starting(
	state: Immutable<State>,
	{ now_ms = getꓽUTC_timestamp‿ms(), last_included_line__uid }: Immutable<Paramsⳇdeclareꓽtoolᐧcall_starting>,
): Immutable<State> {
	const ǃ = assert_from({ declareꓽtoolᐧcall_starting })
	ǃ.require(!state.in_progressⵧtool_call, `a tool call should not be already in progress`)

	const last_line = getꓽcontent__lineⵧlast(state)
	return {
		...state,
		timestamp_ms: now_ms,
		revision: state.revision + 1, // does it count?

		in_progressⵧtoolᐧcall: true, // important

		content: [
			...state.content.map((line) => {
				if (line !== last_line) return line

				return {
					...line,
					status: "in-progress",
				}
			}),
			{
				timestamp_ms: now_ms,
				uid: generateꓽUUIDv4ⵧcrypto(),
				status: "in-progress",
				role: "system",
				content: {
					// empty for now
				},
			},
		],
	}
}

////////////

export interface Paramsⳇdeclareꓽtoolᐧcall_result extends BaseReducerAction {
	response_line__uid: SessionⳇLine["uid"]
	response: SessionⳇLine["content"]
}
export function declareꓽtoolᐧcall_result(
	state: Immutable<State>,
	{ now_ms = getꓽUTC_timestamp‿ms(), response_line__uid, response }: Immutable<Paramsⳇdeclareꓽtoolᐧcall_result>,
): Immutable<State> {
	const ǃ = assert_from({ declareꓽtoolᐧcall_result })
	ǃ.require(state.in_progressⵧtool_call, `an toolᐧcall should have been declared in progress`)

	let response_line_found = false
	return {
		...state,
		timestamp_ms: now_ms,
		revision: state.revision + 1,

		in_progressⵧtool_call: false, // important

		content: [
			...state.content.map((line) => {
				if (!response_line_found && line.status === "in-progress") {
					// XXX wrong, need to prevent prompt if tool call
					line = {
						...line,
						status: "processed",
					}
				}

				if (line.uid === response_line__uid) {
					response_line_found = true
					line = {
						...line,
						content: {
							...line.content,
							...response,
						},
					}
				}

				return line
			}),
		],
	}
}

////////////

// example Ctrl+C after prompting
export interface Paramsⳇinterrupt extends BaseReducerAction {}
export function interrupt(
	state: Immutable<State>,
	{ now_ms = getꓽUTC_timestamp‿ms() }: Immutable<Paramsⳇinterrupt>,
): Immutable<State> {
	if (!state.in_progressⵧinference && !state.in_progressⵧtool_call) return state

	return {
		...state,
		timestamp_ms: now_ms,
		revision: state.revision + 1,

		in_progressⵧtool_call: false,
		in_progressⵧinference: false,

		content: state.content.map((line) => {
			if (line.status !== "waiting" && line.status !== "in-progress") return line

			return {
				...line,
				status: "interrupted",
			}
		}),
	}
}

/////////////////////////////////////////////////

import { assert_from, assertⵧnever_reached, assert } from "@monorepo-private/assert"
import { getꓽUTC_timestamp‿ms, type TimestampUTCMs } from "@monorepo-private/timestamps"
import type { Immutable } from "@monorepo-private/ts--types"
import type { BaseReducerAction } from "@monorepo-private/ts--types--hypermedia"
import { generateꓽUUIDv4ⵧcrypto } from "@monorepo-private/uuid/v4"

import type { State, SessionⳇLine, SessionⳇUId } from "./types.ts"
