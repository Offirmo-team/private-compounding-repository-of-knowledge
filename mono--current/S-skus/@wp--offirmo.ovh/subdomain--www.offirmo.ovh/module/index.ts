/////////////////////////////////////////////////
/*
 WebPropertySpec
 ⇲ ThingWithOnlinePresence
   ⇲ WithOnlinePresence
 ⇲ WebPage
   ⇲ Thing
     ↳ Creator
*/
/////////////////////////////////////////////////

export const THINGⵧONLINE: ThingWithOnlinePresence = {
	urlⵧcanonical: "https://www.offirmo.ovh/",
	title: "offirmo.ovh landing",
	caption: "(caption)",
	creator: CREATOR,
	since‿y: 2026,

	urlsⵧsocial: [
		// TODO 1D
	],

	// more specific than creator's one
	contact: "https://github.com/Offirmo-team/private-compounding-repository-of-knowledge/issues",
}

export const LANDING_PAGE: WebPage = {
	...THINGⵧONLINE,

	icon: {
		emoji: "🛰️",
	},
	//keywords: [""],
	content: {
		// managed by @/web-property
	},
	features: [
		// managed by @/web-property
	],

	/////// SOCIAL
	// TODO

	/////// PWA
	//app_categories: ["utilities"],
	//titleⵧapp: "My Cool PWA",
	//captionⵧapp: "(Pinnable App Demo)",
	// see @/web-property for technical options

	/////// POLISH
	colorⵧbackground: "hsl(337, 16%, 28%)",
	colorⵧforeground: "hsl(42, 100%, 87%)",
	colorⵧtheme: "hsl(248,  9%, 17%)",
}

/////////////////////////////////////////////////
// technical

const ROOT_PAGE: WebPage = {
	...LANDING_PAGE,

	content: {
		html: ["WIP..."], // opt out of default content
		js: [],
	},
	features: [
		// appearance
		"cssⳇbox-layout--natural",
		"cssⳇframework--offirmo",

		// technical
		"normalize-url-trailing-slash",
	],

	/////// PWA
	wantsꓽinstall: false,
}

/////////////////////////////////////////////////
// specific to hosting

// only prod bc it's a test domain, no need for progressive envs
export const SPECⵧprod: WebPropertySpec = {
	...THINGⵧONLINE,
	...ROOT_PAGE,

	host: "github-pages",
	env: "production",

	/////// META
	isꓽpublic: true,
	isꓽdebug: true, // yes
}

/////////////////////////////////////////////////

import type { WebPage, WebPropertySpec, ThingWithOnlinePresence } from "@web-property-outfitter/input"

import { CREATOR } from "@monorepo-private/marketing--creator"
