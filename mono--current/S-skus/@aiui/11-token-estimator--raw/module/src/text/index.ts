/////////////////////////////////////////////////

export type ModelFamily = "generic" | "openai" | "anthropic" | "google" | "meta"

export function estimateꓽtokensⵧtext(text: string, model: ModelFamily = "generic"): number {
	const baseline = encode(text).length

	return Math.ceil(baseline * MODEL_FACTOR[model])
}

const MODEL_FACTOR: Record<ModelFamily, number> = {
	// should be COARSE, this is not science
	generic: 1,
	openai: 1,
	anthropic: 1, // tune empirically
	google: 1, // tune empirically
	meta: 1, // tune empirically
}

/////////////////////////////////////////////////

import { encode } from "gpt-tokenizer/encoding/o200k_base"
