/////////////////////////////////////////////////

export function reduceꓽnoop<State>(state: Immutable<State>, action: Immutable<Actionⳇnoop>): Immutable<State> {
	return state
}

export function reduceꓽset<State>(state: Immutable<State>, action: Immutable<Actionⳇset_<State>>): Immutable<State> {
	return action.new_state
}

export function reduceꓽhack<State>(state: Immutable<State>, action: Immutable<Actionⳇhack_<State>>): Immutable<State> {
	return action.custom_reducer(state)
}

/////////////////////////////////////////////////

import { assert_from, assert } from "@monorepo-private/assert"
import type { Immutable } from "@monorepo-private/ts--types"
import { type Actionⳇnoop, type Actionⳇhack_, type Actionⳇset_ } from "@monorepo-private/ts--types--hypermedia"
