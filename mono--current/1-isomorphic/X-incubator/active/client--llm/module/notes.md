## concepts

two types of APIs:

- task APIs that allow developers to access well-defined built-in AI capabilities, such as the Translator API or the
  Summarizer API
- free-form Prompt API

## End products

- innovative llm client [notes.md](../../../../../S-skus/%7Egenai/notes.md)
- factory?
- company?

## Ideas / goals

- semantic, don't make me select a model
- high level API e.g. summarize, get_vibe
  - decision / system one etc. https://developers.openai.com/api/docs/guides/decisions
    https://www.gradiated.com/library/train-your-own-decision-model/
  - structured output
    https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html
- caching
  - normalization
  - https://www.reddit.com/r/ClaudeCode/comments/1u0068l/i_built_an_l1l2_cache_for_my_ai_coding_assistant/
- live model switch, e.g. to ChatGPT if claude can't generate image
- Rich text?
- https://simonwillison.net/2026/Oct/3/default-hard-budget-caps/
- auto integrate best practices https://claude.dev/blog/getting-the-most-out-of-opus-5-5/
- cost reduction
  - https://news.ycombinator.com/item?id=50703563
  - https://www.requesty.ai/blog/claude-5-minute-prompt-cache https://news.ycombinator.com/item?id=50717029
- guardrails https://arize.com/blog-course/llm-guardrails-protecting-your-ai-application/
  - mood check
  - keys
  - model biases
  - would be reported (add a tool to allow the model to snitch + report)
- use free chrome llm
- input
  - normalization
    - non-destructive (obviously)
    - destructive = spaces, typos etc.
  - sanitization
  - redaction
    - keys
    - PII names
- personas
- auto retry if gated https://ounapuu.ee/posts/2026/11/19/unsafeguards/

Agents

- https://www.anthropic.com/research/building-effective-agents
