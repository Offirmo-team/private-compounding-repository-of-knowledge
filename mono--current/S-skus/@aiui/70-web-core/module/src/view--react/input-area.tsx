/////////////////////////////////////////////////

export interface Prompt {
	text: string
	mode: NonNullable<StateLib.Paramsⳇprompt["mode"]>
}

export interface InputAreaⳇProps {
	onSubmit: (prompt: Prompt) => void
}

export function InputArea({ onSubmit }: InputAreaⳇProps) {
	const [value, setValue] = React.useState<string>(
		//"hi",
		//"introduce yourself with details",
		"what's the weather in Sydney?",
		//"explain the main points of https://eli.thegreenplace.net/2026/rusty-thoughts-on-parse-dont-validate/ (I'm a TS dev)",
	)
	const isꓽempty = value.trim().length === 0

	function handleꓽsubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault()
		submit(getꓽmodeⵧfrom_submitter(e.submitter))
	}

	function handleꓽkeydown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
		const mode = getꓽmodeⵧfrom_shortcut(e)
		if (!mode) return

		e.preventDefault()
		submit(mode)
	}

	function submit(mode: Prompt["mode"]) {
		if (isꓽempty) return

		onSubmit({ text: value.trim(), mode })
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
					onKeyDown={handleꓽkeydown}
				/>
				<button type="submit" name="mode" value={"prompt" satisfies Prompt["mode"]} disabled={isꓽempty}>
					Submit <small>Ctrl+↵</small>
				</button>
				<button type="submit" name="mode" value={"append" satisfies Prompt["mode"]} disabled={isꓽempty}>
					Queue <small>Shift+↵</small>
				</button>
			</form>
		</div>
	)
}

/////////////////////////////////////////////////

function getꓽmodeⵧfrom_submitter(submitter: HTMLElement | null): Prompt["mode"] {
	if (!(submitter instanceof HTMLButtonElement)) return "prompt" // ex. implicit submission

	return submitter.value === "append" ? "append" : "prompt"
}

function getꓽmodeⵧfrom_shortcut(e: React.KeyboardEvent<HTMLTextAreaElement>): Prompt["mode"] | undefined {
	if (e.key !== "Enter") return undefined
	if (e.nativeEvent.isComposing) return undefined // IME composition in progress (CJK input etc.)

	if (e.ctrlKey || e.metaKey) return "prompt" // metaKey = Cmd on macOS
	if (e.shiftKey) return "append"

	return undefined
}

/////////////////////////////////////////////////

import * as StateLib from "@aiui/ontology/session"
import * as React from "react"
