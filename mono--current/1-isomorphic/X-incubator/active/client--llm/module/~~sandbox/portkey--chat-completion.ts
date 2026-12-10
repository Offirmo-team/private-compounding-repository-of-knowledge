import Portkey from "portkey-ai"

// 1. Install: npm install portkey-ai
// 2. Add @openai provider in model catalog
// 3. Use it:

// apiKey = readEnv('PORTKEY_API_KEY') ?? null,
// baseURL = readEnv('PORTKEY_BASE_URL') ?? null,

const portkey = new Portkey()

const response = await portkey.chat.completions.create({
	model: "@openai/gpt-4o",
	messages: [{ role: "user", content: "Say this is a test" }],
})

console.log(response.choices[0].message.content)

// https://api.portkey.ai/v1/chat/completions
