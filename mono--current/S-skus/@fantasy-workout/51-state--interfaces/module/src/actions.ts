/////////////////////////////////////////////////

export interface ActionPause extends BaseReducerAction {
	type: "pause"
}
export interface ActionResume extends BaseReducerAction {
	type: "resume"
}

export type ActionSet = Actionⳇset_<State>
export type ActionHack = Actionⳇhack_<State>

export type Action = ActionPause | ActionResume | Actionⳇupdate_to_now | Actionⳇnoop | ActionSet | ActionHack

/////////////////////////////////////////////////

import type { State, CreateParams } from "@fantasy-workout/state"

import type {
	Actionⳇhack_,
	Actionⳇnoop,
	Actionⳇset_,
	Actionⳇupdate_to_now,
	BaseReducerAction,
} from "@monorepo-private/ts--types--hypermedia"
