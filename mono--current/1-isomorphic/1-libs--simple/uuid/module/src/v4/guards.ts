/////////////////////////////////////////////////

export const schema = z.uuidv4()

export function assertꓽUUIDv4(candidate: Immutable<UUIDv4>): void {
	const ǃ = ǃꓽUUIDv4(candidate)
	ǃ.assertꓽno_issues()
}

export function parseꓽUUIDv4(candidate: Immutable<unknown>): UUIDv4 {
	ǃꓽUUIDv4(candidate).assertꓽno_issues()

	return candidate as UUIDv4
}

/* Not needed for now, used to refine base type -> sub type
isꓽUUIDv4(
 */

/////////////////////////////////////////////////

export function ǃꓽUUIDv4(candidate: Immutable<unknown>): ReturnType<typeof assert_from> {
	const ǃ = assert_from({ ǃꓽUUIDv4 })

	ǃ.forⵧparam({ candidate }).check(schema.parse(candidate))
	if (ǃ.hasꓽissues()) return ǃ

	return ǃ
}

/////////////////////////////////////////////////

import * as z from "zod/mini"

import { assert_from, assertⵧnever_reached, assert } from "@monorepo-private/assert"
import type { Immutable } from "@monorepo-private/ts--types"

import type { UUIDv4 } from "./types.ts"
