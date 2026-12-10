/////////////////////////////////////////////////

export function reduceꓽnoop<State>(state: Immutable<State>, action: Immutable<ActionNoop>): Immutable<State> {
	return state
}

export function reduceꓽset<State>(state: Immutable<State>, action: Immutable<ActionSet_<State>>): Immutable<State> {
	return action.new_state
}

export function reduceꓽhack<State>(state: Immutable<State>, action: Immutable<ActionHack_<State>>): Immutable<State> {
	return action.custom_reducer(state)
}

/////////////////////////////////////////////////

import { assert_from, assert } from "@monorepo-private/assert"
import type { Immutable } from "@monorepo-private/ts--types"
import { type ActionNoop, type ActionHack_, type ActionSet_ } from "@monorepo-private/ts--types--hypermedia"
