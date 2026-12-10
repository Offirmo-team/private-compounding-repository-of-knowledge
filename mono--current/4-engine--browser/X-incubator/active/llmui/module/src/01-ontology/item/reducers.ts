/////////////////////////////////////////////////

export function create(): Immutable<ChatUIⳇItem> {
	return {
		text: "Make no mistakes.",
	}
}

/////////////////////////////////////////////////

import { assert_from, assertⵧnever_reached, assert } from "@monorepo-private/assert"
import type { Immutable } from "@monorepo-private/ts--types"

import type { ChatUIⳇItem } from "./types.ts"
