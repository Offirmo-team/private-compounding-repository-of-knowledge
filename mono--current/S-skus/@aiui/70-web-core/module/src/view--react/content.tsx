/////////////////////////////////////////////////

export interface ContentⳇProps {
	session: Immutable<StateLib.Session>
}

export function Content({ session }: ContentⳇProps) {
	return (
		<div key="pm" className="session__content">
			{session.content.length === 0 && <p>Your word is my command…</p>}
			{session.content.map((line) => (
				<ContentLine key={line.uid} session={session} line={line} />
			))}
		</div>
	)
}

interface ContentLineⳇProps {
	session: Immutable<StateLib.Session>
	line: Immutable<StateLib.SessionⳇLine>
}
function ContentLine({ session, line }: ContentLineⳇProps) {
	const status =
		{
			waiting: "💤",
			ready: "🔜", // should hide quickly once inference/execution is launched
			"in-progress": "⏳",
			interrupted: "❌",
			processed: "✅",
		}[line.status] || "🔴"

	const avatar =
		{
			user: "🧑🏽‍💻",
			assistant: "🤖",
			system: "👁️‍🗨️",
		}[line.role] || "♦️"

	return (
		<div key={line.uid} className="session__content__line">
			<div className="info_bar--top">
				<code className="id">{line.uid}</code>
				<span className="role">{line.role}</span>
				<span className="status">{status}</span>
				<span className="timeline__creation">
					<relative-time datetime={new Date(line.timestamp_ms).toISOString()} />
				</span>
			</div>

			<div className={`content ${line.role}`}>
				<div className="avatar">{avatar}</div>
				<div className={`bubble ${line.role === "user" ? "omr⋄fontꘌMonaspaceRadon" : "omr⋄fontꘌMonaspaceKrypton"}`}>
					{Object.entries(line.content).map(([key, value]) => {
						if (key === "text") {
							return <div key={key}>{value}</div>
						}

						return (
							<div key={key}>
								<code>{key}</code>
								{JSON.stringify(value)}
							</div>
						)
					})}
				</div>
			</div>

			<div className="info_bar--bottom">
				<span className="tokens">X tokens</span>
			</div>
		</div>
	)
}

/////////////////////////////////////////////////

import * as StateLib from "@aiui/ontology/session"
import * as React from "react"

import type { Immutable } from "@monorepo-private/ts--types"
