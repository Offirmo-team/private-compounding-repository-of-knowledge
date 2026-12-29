/////////////////////////////////////////////////

export type SessionⳇUId = string

export type State = Session // semantic alias

// session = context window
export interface Session extends BaseTState, WithLastUserInvestmentTimestamp {
	uid: SessionⳇUId

	name: ContentⳇSingleLine

	content: Array<SessionⳇLine>

	// explicit bc we don't know when inference/tool has been launched
	in_progressⵧinference: boolean
	in_progressⵧtool_call: boolean
}

// a bit vague but it's what most APIs use
export type SessionⳇLineⳇUId = string

export interface SessionⳇLine extends WithTimestamp {
	uid: SessionⳇLineⳇUId

	/////// classic shape
	role: "user" | "assistant" | "system" // classic 3
	// extensions, TBD
	//| "note" // custom user note
	//| "meta" // TODO 1D

	author: ContentⳇSingleLine // model or user (if known)

	content: {
		text?: string
		image?: unknown
		audio?: unknown
		"tool-call--request"?: {
			name: string
			uid: string
			args: unknown // not arguments, reserved word
		}
		"tool-call--response"?: {
			name: string
			uid: string
			result: unknown
		}
	}

	////// meta

	status:
		| "waiting" // submitted by the user but explicitly flagged "wait before inferring" (advanced feature)
		| "ready" // not yet processed, expected to be processed asap (maybe after previous inference/tool call is finished)
		| "in-progress" // inferring or streaming or executing
		| "interrupted" // TODO refine
		| "processed"
}

/////////////////////////////////////////////////

import type { BaseTState, WithLastUserInvestmentTimestamp, WithTimestamp } from "@monorepo-private/offirmo-state"
import type { ContentⳇSingleLine } from "@monorepo-private/ts--types--hypermedia"
