/////////////////////////////////////////////////
// stateless, @see useReducer()

const WHAT_TO_DO_WITH_THAT: SyncReducerFns<StateLib.State, StateLib.Paramsⳇcreate, ActionⳇAny> = {
	init,
	reducer: reduce,
}

/////////////////////////////////////////////////
// stateful, @see useSyncExternalStore()

export function createꓽstore(params: Immutable<StateLib.Paramsⳇcreate> = {}): SyncStoreFns<StateLib.State, ActionⳇAny> {
	const initial_state: Immutable<StateLib.State> = init(params)
	let state: Immutable<StateLib.State> = initial_state
	const subscribers = new Set<() => void>()

	function subscribe(onStoreChange: () => void): SyncStoreUnsubscribeFn {
		console.log(`subscribe() ${subscribers.size}++`)
		subscribers.add(onStoreChange)

		return () => {
			console.log(`subscribe.clean() ${subscribers.size}--`)
			subscribers.delete(onStoreChange)
		}
	}
	function getSnapshot(): Immutable<StateLib.State> {
		return state
	}
	function getServerSnapshot() {
		return initial_state
	}

	function dispatch(action: Immutable<ActionⳇAny>): void {
		state = reduce(state, action)
		_notify_subscribers()
	}

	function _notify_subscribers(): void {
		console.log("notifying…", subscribers.size)
		Array.from(subscribers).forEach((onStoreChange) => onStoreChange())
	}

	/////////////////////////////////////////////////

	return {
		subscribe,
		getSnapshot,
		getServerSnapshot,

		dispatch,
	}
}

/////////////////////////////////////////////////
// pure

export function init(params: Immutable<StateLib.Paramsⳇcreate>): Immutable<StateLib.State> {
	return StateLib.create(params)
}

export function reduce(state: Immutable<StateLib.State>, action: Immutable<ActionⳇAny>): Immutable<StateLib.State> {
	const action_ts_discrimination_not_working = action as any
	switch (action._type) {
		case ActionType["setꓽname"]:
			return StateLib.setꓽname(state, action)
		case ActionType["prompt"]:
			return StateLib.prompt(state, action_ts_discrimination_not_working)
		case ActionType["declareꓽinference_starting"]:
			return StateLib.declareꓽinference_starting(state, action_ts_discrimination_not_working)
		case ActionType["declareꓽinference_result"]:
			return StateLib.declareꓽinference_result(state, action_ts_discrimination_not_working)
		case ActionType["declareꓽtoolᐧcall_starting"]:
			return StateLib.declareꓽtoolᐧcall_starting(state, action_ts_discrimination_not_working)
		case ActionType["declareꓽtoolᐧcall_result"]:
			return StateLib.declareꓽtoolᐧcall_result(state, action_ts_discrimination_not_working)

		//case ACTION_TYPEꘌUPDATE_TO_NOW:
		//	return StateLib.update_to_now(state, action_ts_discrimination_not_working)
		case ACTION_TYPEꘌNOOP:
			return reduceꓽnoop(state, action_ts_discrimination_not_working)
		case ACTION_TYPEꘌSET:
			return reduceꓽset(state, action_ts_discrimination_not_working)
		case ACTION_TYPEꘌHACK:
			return reduceꓽhack(state, action_ts_discrimination_not_working)

		default:
			assertⵧnever_reached(
				{ action },
				{ discriminant: "_type", extra_description: `missing action ${action._type} in centralized reduce()` },
			)
	}
}

// mainly for tests
export function reduceⵧbulk(
	state: Immutable<StateLib.State>,
	actions: Immutable<Array<ActionⳇAny>>,
): Immutable<StateLib.State> {
	return actions.reduce((state, action) => {
		return reduce(state, action)
	}, state)
}

/////////////////////////////////////////////////

import * as StateLib from "@aiui/ontology/session"
import "@openfeature/core"
import { OpenFeature } from "@openfeature/web-sdk"

import { assertⵧnever_reached } from "@monorepo-private/assert"
import {
	type AllStoreFns,
	type SyncStoreUnsubscribeFn,
	reduceꓽnoop,
	reduceꓽset,
	reduceꓽhack,
	type SyncStoreFns,
	type SyncReducerFns,
} from "@monorepo-private/sync-store"
import type { Immutable } from "@monorepo-private/ts--types"
import {
	ACTION_TYPEꘌUPDATE_TO_NOW,
	ACTION_TYPEꘌNOOP,
	ACTION_TYPEꘌSET,
	ACTION_TYPEꘌHACK,
} from "@monorepo-private/ts--types--hypermedia"

import { ActionType, type ActionⳇAny } from "../l1-actions/index.ts"
