import { type WithUID, generate_uuid } from "@monorepo-private/uuid"

import { ElementType, type Element } from "./types.ts"

/////////////////////////////////////////////////

function createꓽelementⵧbase(
	element_type: ElementType,
	{ uid = generate_uuid() }: Readonly<Partial<WithUID>> = {},
): Element {
	return {
		uid,
		element_type,
	}
}

/////////////////////////////////////////////////

export { createꓽelementⵧbase }
