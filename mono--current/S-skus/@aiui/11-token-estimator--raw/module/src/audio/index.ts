export function estimateꓽtokensⵧaudio(duration‿s: PositiveFloat, tokensPerSecond: PositiveFloat = 10) {
	return Math.ceil(duration‿s * tokensPerSecond)
}

/////////////////////////////////////////////////

import type { PositiveFloat } from "@monorepo-private/ts--types"
