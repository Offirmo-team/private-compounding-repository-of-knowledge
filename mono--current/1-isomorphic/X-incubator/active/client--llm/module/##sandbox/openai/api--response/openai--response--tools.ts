/////////////////////////////////////////////////
// https://developers.openai.com/api/docs/guides/function-calling?api-mode=responses&lang=typescript

/////////////////////////////////////////////////
const client = new OpenAI({ baseURL, apiKey })

const tools: OpenAI.Responses.Tool[] = [
	{
		type: "function",
		name: "get_horoscope",
		description: "Get today's horoscope for an astrological sign.",
		parameters: {
			type: "object",
			properties: {
				sign: {
					type: "string",
					description: "An astrological sign like Taurus or Aquarius",
				},
			},
			required: ["sign"],
			additionalProperties: false,
		},
		strict: true,
	},
]

// Create a running input list we will add to over time
let input: OpenAI.Responses.ResponseInput = [{ role: "user", content: "What is my horoscope? I am an Aquarius." }]

let response = await client.responses.create({
	// model: "@bedrock-au/au.anthropic.claude-haiku-5-5",// ✅
	model: "@bedrock-au/au.anthropic.claude-haiku-5-5",

	tools,

	input,
})

// Preserve model output for the next turn
input.push(...toResponseInputItems(response.output))

for (const item of response.output) {
	if (item.type !== "function_call") continue

	if (item.name === "get_horoscope") {
		// 3. Execute the function logic for get_horoscope
		const { sign } = JSON.parse(item.arguments)
		const horoscope = getHoroscope(sign)

		// 4. Provide function call results to the model
		input.push({
			type: "function_call_output",
			call_id: item.call_id,
			output: horoscope,
		})
	}
}

console.log("Final input:")
console.log(JSON.stringify(input, null, 2))

response = await client.responses.create({
	model: "@bedrock-au/au.anthropic.claude-haiku-5-5",

	tools,

	input,
})

console.log("Final output:")
console.log(response.output_text)

/////////////////////////////////////////////////

function getHoroscope(sign: string) {
	return `${sign}: Next Tuesday you will befriend a baby otter.`
}

/////////////////////////////////////////////////

import OpenAI from "openai"
import { toResponseInputItems } from "openai/lib/responses/ResponseInputItems"

import { baseURL, apiKey } from "../openai--creds.ts"
//import { createHeaders } from "portkey-ai"
