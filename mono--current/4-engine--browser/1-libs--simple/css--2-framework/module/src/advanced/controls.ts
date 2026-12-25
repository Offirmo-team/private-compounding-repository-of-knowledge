/////////////////////////////////////////////////
// https://hackernoon.com/removing-that-ugly-focus-ring-and-keeping-it-too-6c8727fefcd2

const DEBUG = true

/////////////////////////////////////////////////

export const install = once(() => {
	window.addEventListener("keydown", function onꓽkeydown(evt) {
		if (evt.key === "Tab") {
			// tab => "I am a keyboard user"
			if (DEBUG) console.info(`[@monorepo-private/css--framework] Keyboard usage detected! (tab key)`)

			document.body.classList.add("user-is-tabbing")

			window.removeEventListener("keydown", onꓽkeydown)
		}
	})
})

/////////////////////////////////////////////////

import { once } from "limit-once"
