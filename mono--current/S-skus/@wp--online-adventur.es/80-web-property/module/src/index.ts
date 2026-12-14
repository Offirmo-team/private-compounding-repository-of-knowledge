/////////////////////////////////////////////////
// technical

const ROOT_PAGE: WebPage = {
	...LANDING_PAGE,

	content: {
		html: ["Loading..."], // opt out of default content
		js: [],
	},
	features: [
		// appearance
		"cssⳇbox-layout--natural",
		//"cssⳇviewport--full",
		"cssⳇframework--offirmo", // we use it, @web-property-outfitter set up many related things

		// technical
		"normalize-url-trailing-slash",
	],

	/////// PWA
	wantsꓽinstall: false,
}

/////////////////////////////////////////////////
// specific to hosting

export const SPECⵧprod: WebPropertySpec = {
	...THINGⵧONLINE,
	...ROOT_PAGE,

	host: "github-pages",
	env: "production",

	/////// META
}

export const SPECⵧpreprod: WebPropertySpec = {
	...SPECⵧprod,
	urlⵧcanonical: "TODO",

	host: "github-pages",
	env: "production",

	/////// META
	isꓽpublic: false,
	isꓽdebug: false,
}

export const SPECⵧnightly: WebPropertySpec = {
	...SPECⵧprod,
	urlⵧcanonical:
		"https://offirmo-team.github.io/private-compounding-repository-of-knowledge/@tracer-bullet--web-app/nightly/",

	host: "github-pages",
	env: "development",

	// TODO specific icon for easy recognition
	// TODO or maybe special color

	/////// META
	isꓽpublic: false,
	isꓽdebug: true,
}

/////////////////////////////////////////////////

import { LANDING_PAGE, THINGⵧONLINE } from "@tracer-bullet--web-app/marketing"
import type { WebPage, WebPropertySpec } from "@web-property-outfitter/input"
