/////////////////////////////////////////////////

export function assertꓽWebPropertySpec(candidate: Immutable<WebPropertySpec>): void {
	const ǃ = ǃꓽWebPropertySpec(candidate)
	ǃ.assertꓽno_issues()
}

export function parseꓽWebPropertySpec(candidate: Immutable<unknown>): WebPropertySpec {
	const clone: unknown = structuredClone(candidate) // expected to be a POD, throws otherwise (ex. functions)
	ǃꓽWebPropertySpec(clone).assertꓽno_issues()

	return clone as WebPropertySpec
}

/* Not needed for now, used to refine base type -> sub type
export function isꓽWebPropertySpec(candidate: Immutable<object>): candidate is Immutable<WebPropertySpec>
export function isꓽWebPropertySpec(candidate: object): candidate is WebPropertySpec
export function isꓽWebPropertySpec(candidate: Immutable<object>): candidate is Immutable<WebPropertySpec> {
	const ǃ = ǃꓽWebPropertySpec(candidate)
	return ǃ.hasꓽno_issues()
}
 */

/////////////////////////////////////////////////

export function ǃꓽWebPropertySpec(candidate: Immutable<unknown>): ReturnType<typeof assert_from> {
	const ǃ = assert_from({ ǃꓽWebPropertySpec })

	ǃ.forⵧparam({ candidate }).check(isꓽobjectⵧdefined_non_array(candidate), `should be a k/v object`)
	if (ǃ.hasꓽissues()) return ǃ

	// TODO 1D convert to proper guards
	const t = candidate as WebPropertySpec
	expectㆍtoㆍbeㆍaㆍvalidㆍWithOnlinePresence(t)
	if (t.creator) expectㆍtoㆍbeㆍaㆍvalidㆍCreator(t.creator)

	return ǃ
}

/////////////////////////////////////////////////

import { assert_from, assertⵧnever_reached, assert } from "@monorepo-private/assert"
import type { Immutable } from "@monorepo-private/ts--types"
import {
	expectㆍtoㆍbeㆍaㆍvalidㆍCreator,
	expectㆍtoㆍbeㆍaㆍvalidㆍWithOnlinePresence,
} from "@monorepo-private/ts--types--hypermedia/_expect"
import { isꓽobjectⵧdefined_non_array } from "@monorepo-private/type-detection"

import type { WebPropertySpec } from "./types.ts"
