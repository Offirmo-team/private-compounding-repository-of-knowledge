/////////////////////////////////////////////////

import { assert } from "@monorepo-private/assert"

export const PLUGIN: Plugin = {
	onꓽload(state: Immutable<StateLib.State>): Immutable<StateLib.State> {
		state.pkg_infos_resolver.declareꓽversion_override("waku", "1.0.0-rc.7") // no v1 yet, trips our resolution logic, TODO 1D fix

		return state
	},

	onꓽnodeⵧdiscoveredⵧfirst_time(state: Immutable<StateLib.State>, node: Immutable<Node>): Immutable<StateLib.State> {
		switch (node?.type) {
			case "monorepo": {
				break
			}
			default:
				break
		}
		return state
	},

	onꓽnodeⵧrefine(state: Immutable<StateLib.State>, node: Immutable<Node>): Immutable<StateLib.State> {
		switch (node?.type) {
			case "monorepo":
				break
			case "package": {
				const pkg_details = node.details
				if (pkg_details._error) {
					break
				}

				if (pkg_details.isꓽapp && pkg_details.depsⵧnormal.has("waku")) {
					state = StateLib.addꓽscript(state, node, "_start:waku__dev", `waku dev`)

					state = StateLib.addꓽscript(state, node, "start", `${PKGꓽNPM_RUN_ALL} clean --parallel _start:waku__dev`)
				}

				break
			}

			default:
				break
		}
		return state
	},

	onꓽapply(state: Immutable<State>, node: Immutable<Node>) {
		switch (node?.type) {
			case "monorepo": {
				break
			}

			case "package": {
				const pkg_details = node.details
				if (pkg_details._error) {
					break
				}

				break
			}

			default:
				break
		}

		return state
	},
}
export default PLUGIN

/////////////////////////////////////////////////

import { PKGꓽNPM_RUN_ALL } from "@infinite-monorepo/decisions"
import { manifestꓽtsconfigᐧjson } from "@infinite-monorepo/plugin--typescript"
import * as StateLib from "@infinite-monorepo/state"
import { type FileOutputPresent, getꓽnodeⵧmonorepo, getꓽruntimeⵧlocal, type State } from "@infinite-monorepo/state"
import {
	type Node,
	type Plugin,
	PATHVARⵧROOTⵧNODE,
	type NodeⳇPackage,
	type NodeⳇWorkspace,
	type StructuredFsⳇFileManifest,
	isꓽtargeting_browser,
	addꓽdependency,
} from "@infinite-monorepo/types-for-plugins"

import type { Immutable, JsonⳇObject } from "@monorepo-private/ts--types"
