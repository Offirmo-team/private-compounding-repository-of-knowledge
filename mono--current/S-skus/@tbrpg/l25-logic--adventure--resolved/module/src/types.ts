/////////////////////////////////////////////////

// Note: matches @see AdventureArchetype['outcome']
export const GainType = Enum(
	"level",
	"health",
	"mana",
	"strength",
	"agility",
	"charisma",
	"wisdom",
	"luck",
	"coin",
	"token",
	"weapon",
	"armor",
	"improvementⵧweapon",
	"improvementⵧarmor",
)
export type GainType = Enum<typeof GainType> // eslint-disable-line no-redeclare

export interface ResolvedAdventure extends WithUID {
	hid: string
	good: boolean
	encounter: Monster | null
	gains: {
		level: number
		health: number
		mana: number
		strength: number
		agility: number
		charisma: number
		wisdom: number
		luck: number
		coin: number
		token: number
		weapon: null | Weapon
		armor: null | Armor
		improvementⵧweapon: boolean
		improvementⵧarmor: boolean
	}
}

/////////////////////////////////////////////////

import { type Armor } from "@tbrpg/logic--armors"
import { type Monster } from "@tbrpg/logic--monsters"
import { type Weapon } from "@tbrpg/logic--weapons"
import { Enum } from "typescript-string-enums"

import { type UID, type WithUID } from "@monorepo-private/uuid"
