/////////////////////////////////////////////////

export function xxx_test_unrandomize_element<T extends WithUID>(x: Readonly<T>, hint?: UID): T {
	return {
		...x,
		uid: hint || "uu1~test~test~test~test~",
	}
}

/////////////////////////////////////////////////

import type { UID, WithUID } from "./types.ts"
