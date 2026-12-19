/////////////////////////////////////////////////

export default async function Page() {
	const data = await whoami()

	return (
		<>
			<title>Chats</title>
			`whoami` {"->"} <code>{data}</code>
		</>
	)
}

export const getConfig = async () => {
	return {
		render: "dynamic",
	} as const
}

/////////////////////////////////////////////////

import { Link } from "waku"

import { whoami } from "../../server/react-server-functions/whoami/index.ts"
