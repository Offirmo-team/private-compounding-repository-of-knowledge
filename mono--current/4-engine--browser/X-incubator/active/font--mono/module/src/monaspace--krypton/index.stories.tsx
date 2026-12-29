import { Normalization as _Norm, DemoꓽAll } from "@storypad/storypad/stories/css/typography/index.stories.ts"

import { All } from "../__shared/use-cases.stories"

import "./index.css"

const KLASS = "omr⋄fontꘌMonaspaceKrypton"
const REFERENCE = "monospace"

export function FontDemoⵧraw() {
	return `
<div class="${KLASS}--raw">
${DemoꓽAll()}
</div>
	`
}

export function Calibration() {
	return `
<div class="${KLASS}">
${_Norm(REFERENCE)}
</div>
	`
}

export function FontDemoⵧCalibrated() {
	return `
<div class="${KLASS}">
${DemoꓽAll(REFERENCE)}
</div>
	`
}

export function UseCases() {
	return `
<div class="${KLASS}">
${All()}
</div>
	`
}
