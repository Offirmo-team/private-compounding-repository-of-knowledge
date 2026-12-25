import type { UID, WithUID } from "./types.ts"

/////////////////////////////////////////////////

describe("@monorepo-private/uuid - types", () => {
	it("should allow extending WithUID", () => {
		interface Test extends WithUID {
			another: UID
		}

		expectTypeOf<Test>().toHaveProperty("uid").toEqualTypeOf<UID>()
		expectTypeOf<Test>().toHaveProperty("another").toEqualTypeOf<UID>()
		expectTypeOf<Test>().toExtend<WithUID>()

		const test: Test = { uid: "uu1", another: "uu1" }
		// @ts-expect-error uuid is readonly
		test.uid = "uu2"
	})
})

/////////////////////////////////////////////////

import { describe, it, expect, expectTypeOf } from "vitest"
