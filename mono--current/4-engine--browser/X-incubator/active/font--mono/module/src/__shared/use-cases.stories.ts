const STYLE = `max-width: 60ch; border: solid 2px black; padding: .3em; margin: .5em 0; border-radius: 0;`

export function UserPromptCurrent() {
	return `
<form action="" style="${STYLE}">
	<textarea rows="5" style="resize: vertical; min-height: 5lh; border: none; width: -webkit-fill-available; font-family: var(--o⋄font-family--main)" name="message">explain the main points of https://eli.thegreenplace.net/2026/rusty-thoughts-on-parse-dont-validate/
(I'm a TS dev)</textarea>
	<button type="submit">Submit</button>
</form>
	`
}

export function UserPromptPast() {
	return `
<pre style="${STYLE}">explain the main points of https://eli.thegreenplace.net/2026/rusty-thoughts-on-parse-dont-validate/
(I'm a TS dev)</pre>
	`
}

export function Speech2() {
	return `
<div style="${STYLE}">
Oh! It's <strong>encyclopedias</strong>! I was expecting something more <em>exciting</em>.
</div>
	`
}

export function All() {
	return `
${UserPromptCurrent()}
${UserPromptPast()}
${Speech2()}
	`
}
