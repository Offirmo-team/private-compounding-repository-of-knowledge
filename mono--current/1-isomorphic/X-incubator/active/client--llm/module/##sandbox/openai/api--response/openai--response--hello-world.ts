/////////////////////////////////////////////////
// https://developers.openai.com/api/reference/typescript/resources/responses/methods/create

/////////////////////////////////////////////////
const client = new OpenAI({ baseURL, apiKey })

const response = await client.responses.create({
	model: "@bedrock-au/au.anthropic.claude-haiku-5-5",

	input: "Write a one-sentence bedtime story about a unicorn.",
})

console.log(response.output_text)

/////////////////////////////////////////////////

import OpenAI from "openai"

import { baseURL, apiKey } from "../openai--creds.ts"
