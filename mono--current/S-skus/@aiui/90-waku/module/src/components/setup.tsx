"use client"

export function Setup() {
	console.log("Hey from Setup")
	if (globalThis.window) {
		import("@monorepo-private/css--framework")
	}

	return null
}
