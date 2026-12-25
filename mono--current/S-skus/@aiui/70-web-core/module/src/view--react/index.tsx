/////////////////////////////////////////////////
/// <reference types="@types/dom-chromium-ai" />
"use client"

export interface SessionⳇProps {
	initial_state: Immutable<StateLib.Session>
}

export function Session({ initial_state }: SessionⳇProps) {
	console.log(`<Session />`)
	return <Session_ key={initial_state.uid} initial_state={initial_state} />
}

export function Session_({ initial_state }: SessionⳇProps) {
	// TODO 1D cleanup rsrc?

	const syncExternalStore = React.useRef(createꓽstoreⵧactive({ initial_state }))

	const state = React.useSyncExternalStore(
		syncExternalStore.current.subscribe,
		syncExternalStore.current.getSnapshot,
		function getServerSnapshot() {
			return initial_state
		},
	)

	const onꓽprompt = React.useCallback(function _onꓽprompt(message: string) {
		console.log("onꓽprompt()", { message })

		onꓽinteraction()

		syncExternalStore.current.dispatch({
			_type: "prompt",
			text: message,
		})
	}, [])

	console.log(`<Session_ />`, { state })
	return (
		<div key={state.uid} className="session">
			<h3>
				Chat: <code className="id">[{state.uid}]</code> {StateLib.getꓽname(state)}
			</h3>

			<Content session={state} />

			<InProgress session={state} />

			<hr />

			<InputArea onSubmit={onꓽprompt} />
		</div>
	)
}

/////////////////////////////////////////////////

function onꓽinteraction() {
	void createꓽChromeBuiltinAISession()
}

/////////////////////////////////////////////////

interface ContentⳇProps {
	session: Immutable<StateLib.Session>
}
function Content({ session }: ContentⳇProps) {
	return (
		<div key="pm" className="session__content">
			{session.content.length === 0 && <p>Your word is my command…</p>}
			{session.content.map((line) => (
				<ContentLine session={session} line={line} />
			))}
		</div>
	)
}

interface ContentLineⳇProps {
	session: Immutable<StateLib.Session>
	line: Immutable<StateLib.SessionⳇLine>
}
function ContentLine({ session, line }: ContentLineⳇProps) {
	const emoji =
		{
			waiting: "💤",
			ready: "🔜", // should hide quickly once inference/execution is launched
			"in-progress": "⏳",
			interrupted: "❌",
			processed: "✅",
		}[line.status] || "🔴"

	return (
		<div key={line.uid} className="session__content__line">
			<code className="id">{line.uid}</code>
			<span className="date">{line.timestamp_ms}</span>
			<span className="role">{line.role}</span>
			<span className="emoji">{emoji}</span>
			{line.content.text}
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

interface InputAreaⳇProps {
	onSubmit: (message: string) => void
}

function InputArea({ onSubmit }: InputAreaⳇProps) {
	const [value, setValue] = React.useState<string>(
		"what's the weather in Sydney?",
		//"explain the main points of https://eli.thegreenplace.net/2026/rusty-thoughts-on-parse-dont-validate/ (I'm a TS dev)",
	)
	const isꓽempty = value.trim().length === 0

	function handleꓽsubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault()
		if (isꓽempty) return

		onSubmit(value.trim())
		setValue("")
	}

	return (
		<div className="input-area">
			<form onSubmit={handleꓽsubmit}>
				<textarea
					className="o⋄widthꘌ100pc"
					rows={5}
					style={{
						resize: "vertical",
						minHeight: "5lh",
						//border: "none",
					}}
					name="message"
					value={value}
					onChange={(e) => setValue(e.target.value)}
					onKeyDown={submitꓽonꓽctrl_enter}
				/>
				<button type="submit" disabled={isꓽempty}>
					Submit
				</button>
			</form>
		</div>
	)
}

function submitꓽonꓽctrl_enter(e: React.KeyboardEvent<HTMLTextAreaElement>) {
	if (e.key !== "Enter") return
	if (!(e.ctrlKey || e.metaKey)) return // metaKey = Cmd on macOS
	if (e.nativeEvent.isComposing) return // IME composition in progress (CJK input etc.)

	e.preventDefault()
	// requestSubmit() (unlike submit()) fires the "submit" event → goes through onSubmit
	e.currentTarget.form?.requestSubmit()
}

/////////////////////////////////////////////////

/*
export interface Props {
	item: Immutable<ChatUIⳇItem>
}

export function ChatUiItem() {
	return <>TODO</>
}
*/

/////////////////////////////////////////////////

import "@monorepo-private/css--framework/css"
import "@monorepo-private/font--mono--handwritten/css"
import * as React from "react"

import { assert_from, assertⵧnever_reached, assert } from "@monorepo-private/assert"
import type { Immutable } from "@monorepo-private/ts--types"

import * as StateLib from "../01-ontology/session/index.ts"
import { createꓽstoreⵧactive, createꓽChromeBuiltinAISession } from "../20-imp-cbiai/index.ts"
import "./index.css"
//import "./theme.css"
