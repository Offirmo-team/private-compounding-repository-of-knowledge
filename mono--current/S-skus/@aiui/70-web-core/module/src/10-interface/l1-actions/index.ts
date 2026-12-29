/////////////////////////////////////////////////

export const ActionType = Enum(
	"prompt",
	"setꓽname",
	"declareꓽinference_starting",
	"declareꓽinference_result",
	"declareꓽtoolᐧcall_starting",
	"declareꓽtoolᐧcall_result",

	//ACTION_TYPEꘌUPDATE_TO_NOW,

	ACTION_TYPEꘌNOOP,
	ACTION_TYPEꘌSET,
	ACTION_TYPEꘌHACK,
)
export type ActionType = Enum<typeof ActionType> // eslint-disable-line no-redeclare

/////////////////////////////////////////////////

export interface Actionⳇprompt extends StateLib.Paramsⳇprompt, ReducerAction {
	_type: (typeof ActionType)["prompt"]
}

export interface Actionⳇdeclareꓽinference_starting extends StateLib.Paramsⳇdeclareꓽinference_starting, ReducerAction {
	_type: (typeof ActionType)["declareꓽinference_starting"]
}
export interface Actionⳇdeclareꓽinference_result extends StateLib.Paramsⳇdeclareꓽinference_result, ReducerAction {
	_type: (typeof ActionType)["declareꓽinference_result"]
}

export interface Actionⳇdeclareꓽtoolᐧcall_starting extends StateLib.Paramsⳇdeclareꓽtoolᐧcall_starting, ReducerAction {
	_type: (typeof ActionType)["declareꓽtoolᐧcall_starting"]
}
export interface Actionⳇdeclareꓽtoolᐧcall_result extends StateLib.Paramsⳇdeclareꓽtoolᐧcall_result, ReducerAction {
	_type: (typeof ActionType)["declareꓽtoolᐧcall_result"]
}

export interface Actionⳇsetꓽname extends StateLib.Paramsⳇsetꓽname, ReducerAction {
	_type: (typeof ActionType)["setꓽname"]

	new_name: string
}

export type ActionⳇSet = Actionⳇset_<StateLib.State>
export type ActionⳇHack = Actionⳇhack_<StateLib.State>

export type ActionⳇAny =
	| Actionⳇprompt
	| Actionⳇdeclareꓽinference_starting
	| Actionⳇdeclareꓽinference_result
	| Actionⳇdeclareꓽtoolᐧcall_starting
	| Actionⳇdeclareꓽtoolᐧcall_result
	| Actionⳇsetꓽname
	// | ActionⳇUpdateToNow
	| Actionⳇnoop
	| ActionⳇSet
	| ActionⳇHack

/////////////////////////////////////////////////

// needed for some validations
export function getꓽaction_types(): string[] {
	return Enum.keys(ActionType)
}

/////////////////////////////////////////////////

export {
	type Actionⳇupdate_to_now,
	type Actionⳇnoop,

	// for convenience
	createꓽaction,
}

/////////////////////////////////////////////////

import * as StateLib from "@aiui/ontology/session"
import { Enum } from "typescript-string-enums"

import {
	type BaseReducerAction,
	createꓽaction__base,
	createꓽaction,
	ACTION_TYPEꘌUPDATE_TO_NOW,
	type Actionⳇupdate_to_now,
	createꓽactionꘌupdate_to_now,
	ACTION_TYPEꘌNOOP,
	type Actionⳇnoop,
	createꓽactionꘌnoop,
	ACTION_TYPEꘌHACK,
	type Actionⳇhack_,
	createꓽactionꘌhack,
	ACTION_TYPEꘌSET,
	type Actionⳇset_,
	createꓽactionꘌset,
	type ReducerAction,
} from "@monorepo-private/ts--types--hypermedia"
