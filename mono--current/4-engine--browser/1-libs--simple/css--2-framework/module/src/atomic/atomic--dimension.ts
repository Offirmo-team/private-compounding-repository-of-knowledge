/////////////////////////////////////////////////
//console.log('Hello from atomic--dimension.ts!')

const DEBUG = true

/////////////////////////////////////////////////

export function install() {
	const referer = new URLSearchParams(window.location.search).get("ref")
	if (referer !== "webmanifest") return // TODO 1D move const to @monorepo-private/decisions ?

	DEBUG &&
		console.log(
			"Hello from @monorepo-private/css--framework / atomic--dimension.tsx: dynamically tweaking some CSS: o⋄full-viewport for iOs pinned app...",
		)
	style_once({
		id: "pinned-webapp-adjustments--viewport",
		css: `
:root {
	/* see @monorepo-private/css--framework/src/atomic/atomic--dimension.css#L12
	 * pinned apps on iOs: dv* are not full screen
	 */
	--o⋄full-viewport__width: 100lvw;
	--o⋄full-viewport__height: 100lvh;
}
`,
	})
}

/////////////////////////////////////////////////

import style_once from "@monorepo-private/style-once"
