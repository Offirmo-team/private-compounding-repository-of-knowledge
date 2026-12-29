/////////////////////////////////////////////////
/// <reference types="@types/dom-chromium-ai" />
"use client"

export interface SessionⳇProps {
	initial_state: Immutable<StateLib.Session>
}

export function Session({ initial_state }: SessionⳇProps) {
	console.log(`<Session uid="${initial_state.uid}"/>`)

	// key = remount (= fresh store) when navigating to another session
	return <SessionⵧInner key={initial_state.uid} initial_state={initial_state} />
}

function SessionⵧInner({ initial_state }: SessionⳇProps) {
	console.log(`<SessionⵧInner uid="${initial_state.uid}"/>`)

	// NOT useMemo: it's only a perf hint (React may discard it) + initial_state identity changes on each RSC payload
	const [syncExternalStore] = React.useState(() => createꓽstore({ initial_state }))

	React.useEffect(() => {
		_lma()
		_lmk()
		_lmr()
		return add_interactivity(syncExternalStore)
	}, [syncExternalStore])

	const state = React.useSyncExternalStore(
		syncExternalStore.subscribe,
		syncExternalStore.getSnapshot,
		syncExternalStore.getServerSnapshot,
	)

	const onꓽprompt = React.useCallback(
		function _onꓽprompt({ text, mode }: Prompt) {
			console.log("onꓽprompt()", { text, mode })

			syncExternalStore.dispatch({
				_type: "prompt",
				text,
				mode,
			})
		},
		[syncExternalStore],
	)

	return (
		<div className="session">
			<h3>
				Chat: <code className="id">[{state.uid}]</code> {StateLib.getꓽname(state)}
			</h3>

			<Content session={state} />

			<InProgress session={state} />

			<hr />

			<InputArea onSubmit={onꓽprompt} />

			<hr />

			<ul>
				{[
					"chrome://flags/#prompt-api",
					"chrome://flags/#prompt-api-tool-use",
					"chrome://on-device-internals",
					"https://chrome.dev/web-ai-demos/prompt-api-tool-use/",
				].map((u) => (
					<li key={u}>
						<code>{u} </code>
					</li>
				))}
			</ul>
		</div>
	)
}

/////////////////////////////////////////////////

interface InProgressⳇProps {
	session: Immutable<StateLib.Session>
}

function InProgress({ session }: InProgressⳇProps) {
	return (
		<div className="o⋄border-colorꘌancillary">
			{session.in_progressⵧinference && (
				<p>
					<label htmlFor="in_progressⵧinference">Inferring…</label>
					<progress id="in_progressⵧinference" />
				</p>
			)}
			{session.in_progressⵧtool_call && (
				<p>
					<label htmlFor="in_progressⵧtool_call">Calling tool…</label>
					<progress id="in_progressⵧtool_call" />
				</p>
			)}
		</div>
	)
}

/////////////////////////////////////////////////

import { RelativeTimeElement } from "@github/relative-time-element"

declare module "react" {
	namespace JSX {
		interface IntrinsicElements {
			"relative-time": React.DetailedHTMLProps<React.HTMLAttributes<RelativeTimeElement>, RelativeTimeElement> &
				Partial<Omit<RelativeTimeElement, keyof HTMLElement>>
		}
	}
}

/////////////////////////////////////////////////

import "@monorepo-private/css--framework/css"
import * as StateLib from "@aiui/ontology/session"
import * as React from "react"

import { assert_from, assertⵧnever_reached, assert } from "@monorepo-private/assert"
import { load as _lma } from "@monorepo-private/font--mono/monaspace--argon"
import { load as _lmk } from "@monorepo-private/font--mono/monaspace--krypton"
import { load as _lmr } from "@monorepo-private/font--mono/monaspace--radon"
import "./theme.css"
import "./index.css"

import type { Immutable } from "@monorepo-private/ts--types"

import { createꓽstore } from "../10-interface/l2-reducer/index.ts"
import { add_interactivity } from "../20-imp-cbiai/index.ts"

import { Content, type Prompt } from "./content.tsx"
import { InputArea } from "./input-area.tsx"
