/////////////////////////////////////////////////

export interface Paramsⳇcreate extends BaseReducerAction {
	initial_state?: undefined | Partial<State>
}
export function create({ initial_state, now_ms = getꓽUTC_timestamp‿ms() }: Immutable<Paramsⳇcreate>): Immutable<State> {
	return {
		schema_version: 0,
		revision: 0,
		timestamp_ms: now_ms, // NOTE non-deterministic
		last_user_investment_tms: 0, // nothing worth yet
		uid: generateꓽUUIDv4ⵧcrypto(), // NOTE non-deterministic
		name: `(unnammed)`, // TODO put date TODO auto update
		content: [],
		in_progressⵧinference: false,
		in_progressⵧtool_call: false,

		...initial_state,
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

	// TODO append = add without prompting immediately
	// https://developer.chrome.com/docs/ai/prompt-api#append_messages
}
export function prompt(
	state: Immutable<State>,
	{ now_ms = getꓽUTC_timestamp‿ms(), text }: Immutable<Paramsⳇprompt>,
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
				status: "ready",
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
	last_user_content__uid: SessionⳇLine["uid"]
}
export function declareꓽinference_starting(
	state: Immutable<State>,
	{ now_ms = getꓽUTC_timestamp‿ms(), last_user_content__uid }: Immutable<Paramsⳇdeclareꓽinference_starting>,
): Immutable<State> {
	const ǃ = assert_from({ declareꓽinference_starting })
	ǃ.require(!state.in_progressⵧinference, `an inference should not be already in progress`)

	let last_user_content_found = false

	return {
		...state,
		timestamp_ms: now_ms,
		revision: state.revision + 1, // does it count?

		in_progressⵧinference: true, // important

		content: [
			...state.content.map((line) => {
				if (line.role === "user" && line.status !== "processed" && !last_user_content_found) {
					line = {
						...line,
						status: "in-progress",
					} satisfies SessionⳇLine
				}

				if (line.uid === last_user_content__uid) last_user_content_found = true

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

// TODO inference result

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
