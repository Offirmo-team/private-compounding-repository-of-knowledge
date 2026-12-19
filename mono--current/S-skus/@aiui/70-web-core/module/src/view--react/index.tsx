/////////////////////////////////////////////////

export function Session() {
	import("@monorepo-private/css--framework")
	load()

	return (
		<div className="session">
			<PastMessages />
			<InProgress />
			<InputArea />
		</div>
	)
}

function PastMessages() {
	return <div>TODO past messages</div>
}

function InProgress() {
	return <div>TODO in progress</div>
}

function InputArea() {
	return (
		<div className="input-area">
			<form>
				<textarea
					rows={5}
					style={{
						resize: "vertical",
						minHeight: "5lh",
						//border: "none",
						width: "-webkit-fill-available",
					}}
					name="message"
				>
					explain the main points of https://eli.thegreenplace.net/2026/rusty-thoughts-on-parse-dont-validate/ (I'm
					a TS dev)
				</textarea>
				<button type="submit">Submit</button>
			</form>
		</div>
	)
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

import { assert_from, assertⵧnever_reached, assert } from "@monorepo-private/assert"
import { load } from "@monorepo-private/font--mono--handwritten"
import type { Immutable } from "@monorepo-private/ts--types"

import type { ChatUIⳇItem } from "../01-ontology/item/types.ts"
