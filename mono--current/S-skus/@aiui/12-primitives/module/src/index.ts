/////////////////////////////////////////////////

export type ClassicChatRole = "user" | "assistant" | "system"

export interface ToolDefinition {
	// TODO
	name: ContentⳇSingleLine
	description: string
	// input schema?
}

/////////////////////////////////////////////////

import type { ContentⳇSingleLine } from "@monorepo-private/ts--types--hypermedia"
