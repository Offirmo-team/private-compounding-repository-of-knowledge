/////////////////////////////////////////////////

export default function Page() {
	return <Session />
}

export const getConfig = async () => {
	return {
		render: "dynamic",
	} as const
}

/////////////////////////////////////////////////

import { Session } from "@aiui/web-core"
import { Link } from "waku"
