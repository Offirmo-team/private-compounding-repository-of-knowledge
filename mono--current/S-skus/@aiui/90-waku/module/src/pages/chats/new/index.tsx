/////////////////////////////////////////////////

export const getConfig = async () => {
	return {
		render: "dynamic",
	} as const
}

export default function Page() {
	console.log("Hey from <Page /> /new")
	const new_state = StateLib.create({}) // no need to persist it before user investment
	return <Session initial_state={new_state} />
}

/////////////////////////////////////////////////

import { StateLib } from "@aiui/web-core"
import { Session } from "@aiui/web-core/view--react"
import { Link } from "waku"
