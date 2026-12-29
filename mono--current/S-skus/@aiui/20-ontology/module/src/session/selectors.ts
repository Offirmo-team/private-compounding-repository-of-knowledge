/////////////////////////////////////////////////

export function getꓽname(state: Immutable<State>): string {
	return state.name
}

export function getꓽcontent__lineⵧlast(state: Immutable<State>): SessionⳇLine | undefined {
	return state.content.at(-1)
}

export function getꓽcontent__after(state: Immutable<State>, uid: SessionⳇLineⳇUId): SessionⳇLine[] {
	let uid_found = uid === "" // "" special value for all
	return state.content.filter((line) => {
		if (line.uid === uid) {
			uid_found = true
			return false // after this one
		}

		return uid_found
	})
}

export function hasꓽuserⵧinvestment(state: Immutable<State>): boolean {
	return state.last_user_investment_tms > 0
}

export function hasꓽtodo__inference(state: Immutable<State>): boolean {
	const last_content_line = getꓽcontent__lineⵧlast(state)
	if (!last_content_line) return false

	// TODO maybe more complex?
	if (last_content_line.role !== "user") return false

	if (last_content_line.status !== "ready") {
		return false
	}

	return true
}

export function hasꓽtodo__tool_call(state: Immutable<State>): boolean {
	const last_content_line = getꓽcontent__lineⵧlast(state)
	if (!last_content_line) return false

	// TODO maybe more complex?
	if (last_content_line.role !== "assistant") return false

	if (last_content_line.status !== "processed") {
		return false
	}

	return !!last_content_line.content["tool-call--request"]
}

/////////////////////////////////////////////////

import { assert_from, assertⵧnever_reached, assert } from "@monorepo-private/assert"
import type { Immutable } from "@monorepo-private/ts--types"

import type { Session as State, SessionⳇLine, SessionⳇLineⳇUId, SessionⳇUId } from "./types.ts"
