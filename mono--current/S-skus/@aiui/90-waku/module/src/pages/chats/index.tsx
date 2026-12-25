/////////////////////////////////////////////////

export const getConfig = async () => {
	return {
		render: "static",
	} as const
}

export default function Page() {
	const sessions: Array<unknown> = []

	return (
		<>
			TODO 1D list of sessions
			<br />
			<Link to="/chats/new">Create new session</Link>
		</>
	)
}

/////////////////////////////////////////////////

import { Link } from "waku"
