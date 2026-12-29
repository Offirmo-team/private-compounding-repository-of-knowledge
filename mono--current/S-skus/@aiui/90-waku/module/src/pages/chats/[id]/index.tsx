/////////////////////////////////////////////////

export const getConfig = async () => {
	return {
		render: "dynamic",
	} as const
}

export default async function Page({ params: { id } }: PageProps<"/chats/[id]">) {
	const data = await getData(id)

	return <Session initial_state={data} />
}

const getData = async (id: unknown) => {
	const uid = parseꓽUUIDv4(id) // crash if incorrect

	// TODO 1D load from persisted data
	// TODO pass the id and the data promise for better suspense?

	return StateLib.create({ initial_state: { uid } })
}

/////////////////////////////////////////////////

import { StateLib } from "@aiui/web-core"
import { Session } from "@aiui/web-core/view--react"
import { Link } from "waku"
import type { PageProps } from "waku/router"

import { parseꓽUUIDv4 } from "@monorepo-private/uuid/v4"
