export function estimateꓽtokensⵧimage(width‿px: PositiveInteger, height‿px: PositiveInteger) {
	const megapixels = (width‿px * height‿px) / 1_000_000

	return Math.ceil(250 + megapixels * 500)
}

/////////////////////////////////////////////////

import type { PositiveInteger } from "@monorepo-private/ts--types"
