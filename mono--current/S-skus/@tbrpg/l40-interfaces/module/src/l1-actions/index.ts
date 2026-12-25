/////////////////////////////////////////////////

export const ActionType = Enum(
	"play",
	"equip_item",
	"sell_item",
	"rename_avatar",
	"switch_class",

	"redeem_code",

	"re_seed",
	"on_start_session",
	"on_logged_in_refresh",
	"acknowledge_engagement_msg_seen",
	ACTION_TYPEꘌUPDATE_TO_NOW,

	ACTION_TYPEꘌNOOP,
	ACTION_TYPEꘌSET,
	ACTION_TYPEꘌHACK,
)
export type ActionType = Enum<typeof ActionType> // eslint-disable-line no-redeclare

/////////////////////////////////////////////////

export interface ActionPlay extends BaseReducerAction {
	type: (typeof ActionType)["play"]
}

export interface ActionEquipItem extends BaseReducerAction, EquipItemParams {
	type: (typeof ActionType)["equip_item"]
}

export interface ActionSellItem extends BaseReducerAction, SellItemParams {
	type: (typeof ActionType)["sell_item"]
}

export interface ActionRenameAvatar extends BaseReducerAction {
	type: (typeof ActionType)["rename_avatar"]
	new_name: string
}

export interface ActionSwitchClass extends BaseReducerAction {
	type: (typeof ActionType)["switch_class"]
	new_class: CharacterClass
}

export interface ActionRedeemCode extends BaseReducerAction {
	type: (typeof ActionType)["redeem_code"]
	code: string
}

export interface ActionReSeed extends BaseReducerAction {
	type: (typeof ActionType)["re_seed"]
	seed: number
}

export interface ActionStartSession extends BaseReducerAction, StartSessionParams {
	type: (typeof ActionType)["on_start_session"]
}

export interface ActionRefreshLoggedInInfos extends BaseReducerAction {
	type: (typeof ActionType)["on_logged_in_refresh"]
	is_logged_in: boolean
	roles: string[]
}

export interface ActionAcknowledgeEngagementMsgSeen extends BaseReducerAction, AcknowledgeEngagementMsgSeenParams {
	type: (typeof ActionType)["acknowledge_engagement_msg_seen"]
	uids: Array<PendingEngagementUId>
}

export type ActionSet = Actionⳇset_<State>
export type ActionHack = Actionⳇhack_<State>

export type TBRPGAction =
	| ActionPlay
	| ActionEquipItem
	| ActionSellItem
	| ActionRenameAvatar
	| ActionSwitchClass
	| ActionRedeemCode
	| ActionReSeed
	| ActionStartSession
	| ActionRefreshLoggedInInfos
	| ActionAcknowledgeEngagementMsgSeen
	| Actionⳇupdate_to_now
	| Actionⳇnoop
	| ActionSet
	| ActionHack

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

import { type PendingEngagementUId } from "@oh-my-rpg/state--engagement"
import {
	type State,
	type StartSessionParams,
	type AcknowledgeEngagementMsgSeenParams,
	type EquipItemParams,
	type SellItemParams,
} from "@tbrpg/state"
import { CharacterClass } from "@tbrpg/state--character"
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
} from "@monorepo-private/ts--types--hypermedia"
