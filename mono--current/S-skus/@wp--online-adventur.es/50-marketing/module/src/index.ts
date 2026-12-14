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

export { CREATOR }

export const THINGⵧONLINE: ThingWithOnlinePresence = {
	urlⵧcanonical: "https://www.online-adventur.es/",
	title: "Offirmo’s Online Adventures",
	caption: "Indie Adventure Games, in your browser, free, Open Source.",
	creator: CREATOR,
	since‿y: 2019,

	urlsⵧsocial: [
		// TODO 1D
	],

	// more specific than creator's one
	contact: "https://github.com/online-adventures/online-adventures.github.io/issues",
}

export const LANDING_PAGE: WebPage = {
	...THINGⵧONLINE,

	icon: {
		emoji: "⚔️",
	},
	keywords: [],
	content: {
		// managed by @/web-property
	},
	features: [
		// managed by @/web-property
	],

	/////// SOCIAL
	// TODO

	/////// PWA
	app_categories: ["entertainment"],
	//titleⵧapp: "My Cool PWA",
	//captionⵧapp: "(Pinnable App Demo)",
	// see @/web-property for technical options

	/////// POLISH
	colorⵧbackground: "hsl(337, 16%, 28%)",
	colorⵧforeground: "hsl(42, 100%, 87%)",
	colorⵧtheme: "hsl(248,  9%, 17%)",
}

/////////////////////////////////////////////////

import type { WebPage, ThingWithOnlinePresence } from "@web-property-outfitter/input"

import { CREATOR } from "@monorepo-private/marketing--creator"
