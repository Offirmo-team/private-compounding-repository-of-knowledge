import { type TimestampUTCMs } from "@monorepo-private/timestamps"
import type { Immutable } from "@monorepo-private/ts--types"

import {
	type ReducerAction,
	ACTION_TYPEꘌNOOP,
	type Actionⳇnoop,
	ACTION_TYPEꘌUPDATE_TO_NOW,
	type Actionⳇupdate_to_now,
	ACTION_TYPEꘌSET,
	type Actionⳇset_,
	ACTION_TYPEꘌHACK,
	type Actionⳇhack_,
} from "./types.ts"

/////////////////////////////////////////////////

function createꓽaction__base(now_ms?: TimestampUTCMs): Omit<ReducerAction, "type"> {
	return {
		...(now_ms && { now_ms }), // only if provided
		expected_revisions: {}, // to allow easy setting
	}
}

function createꓽaction<SomeAction extends ReducerAction>(
	attributes: Omit<SomeAction, "now_ms">,
	now_ms?: TimestampUTCMs,
): SomeAction {
	return {
		...createꓽaction__base(now_ms),
		...attributes,
	} as SomeAction
}

function createꓽactionꘌnoop(): Actionⳇnoop {
	return createꓽaction<Actionⳇnoop>({
		type: ACTION_TYPEꘌNOOP,
	})
}

function createꓽactionꘌupdate_to_now(): Actionⳇupdate_to_now {
	return createꓽaction<Actionⳇupdate_to_now>({
		type: ACTION_TYPEꘌUPDATE_TO_NOW,
	})
}

function createꓽactionꘌset<State>(new_state: State): Actionⳇset_<State> {
	return createꓽaction<Actionⳇset_<State>>({
		type: ACTION_TYPEꘌSET,
		new_state,
	})
}

function createꓽactionꘌhack<State>(custom_reducer: (state: Immutable<State>) => Immutable<State>): Actionⳇhack_<State> {
	return createꓽaction<Actionⳇhack_<State>>({
		type: ACTION_TYPEꘌHACK,
		custom_reducer,
	})
}

/////////////////////////////////////////////////

export {
	createꓽaction__base,
	createꓽaction,
	createꓽactionꘌnoop,
	createꓽactionꘌupdate_to_now,
	createꓽactionꘌset,
	createꓽactionꘌhack,
}
