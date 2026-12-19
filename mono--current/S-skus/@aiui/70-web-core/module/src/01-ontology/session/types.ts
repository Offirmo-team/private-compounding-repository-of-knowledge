/////////////////////////////////////////////////

export type SessionⳇUId = string

// session = context window
export interface Session {
	uid: SessionⳇUId

	name: ContentⳇSingleLine

	content: Array<SessionⳇMsg>
}

// a bit vague but it's what most APIs use
export type SessionⳇMsgⳇUId = string

export interface SessionⳇMsg {
	uid: SessionⳇMsgⳇUId

	// hum hum hum
}

/////////////////////////////////////////////////

import type { ContentⳇSingleLine } from "@monorepo-private/ts--types--hypermedia"
