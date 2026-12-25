/////////////////////////////////////////////////

import { type UID, type WithUID, generate_uuid, xxx_test_unrandomize_element } from "./index.ts"

interface Test extends WithUID {
	another: UID
}

describe("@monorepo-private/uuid - utils", () => {
	describe("xxx_test_unrandomize_element()", () => {
		describe("when provided a uid prop", () => {
			it("should turn it into a fixed value", () => {
				const rng = getꓽRNGⵧISAAC32().seed(123)

				const out: Readonly<Test> = {
					uid: generate_uuid({ rng }),
					another: generate_uuid({ rng }),
				}

				const randomized: Readonly<Test> = xxx_test_unrandomize_element(out)

				expect(randomized.uid).not.toBe(out.uid)
				expect(randomized.another).toBe(out.another)
			})
		})
	})
})

/////////////////////////////////////////////////

import { describe, it, expect } from "vitest"

import { getꓽRNGⵧISAAC32 } from "@monorepo-private/random"
