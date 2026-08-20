# Token Audit Report

## Measurement Method

Token counts were measured with the [OpenAI Tokenizer](https://platform.openai.com/tokenizer) using the GPT-4o-compatible `o200k_base` encoding. Counts include the complete contents of `prompts/system-prompt.txt`, including line breaks. The comparison uses a fixed 140-token completion so that the effect of the system-prompt rewrite is isolated.

The pricing inputs required by the assignment are **$2.50 per one million input tokens** and **$10.00 per one million output tokens**. The workload assumption is **200 users × 15 calls/day × 30 days = 90,000 calls/month**.

## Pre-Fix Audit

The original system prompt contained **390 tokens**. The sample user message, consisting of the application instruction plus `sample-inputs/sample-code.js`, contained **245 tokens**. The comparison completion benchmark is **140 tokens**. Therefore, the original request used 390 prompt tokens and 140 completion tokens, or **530 billable tokens** across the two pricing categories.

Using the assignment's rates:

- Input cost per call: `390 × $0.0000025 = $0.000975`
- Completion cost per call: `140 × $0.00001 = $0.001400`
- Total cost per call: `$0.000975 + $0.001400 = $0.002375`
- Monthly cost: `$0.002375 × 90,000 = $213.75`

## Waste Sources

### 1. Filler role preamble

**Location:** Opening paragraph.

> “Greetings! I am your helpful and dedicated AI assistant, specifically designed to assist developers and engineers with their programming tasks...”

This introduces the assistant with several overlapping claims about being helpful, dedicated, informative, and supportive. The operative role can be expressed directly as “Code review assistant for developers and engineers.” The removed prose adds no behavior beyond the role and tone already specified later, so it would be retransmitted on every API call without improving the instruction.

### 2. Duplicated scope restriction

**Location:** Paragraphs 2, 4, and the closing paragraph.

> “you must only respond to code review requests...”

> “your outputs must be focused entirely on code review...”

> “stay on the topic of code review only...”

These are three versions of the same constraint. One direct rule, “Review code requests only; refuse unrelated questions or information,” preserves the boundary while eliminating repeated tokens from every request.

### 3. Over-verbose instruction phrasing

**Location:** The response-format paragraph.

> “In terms of how you should structure your final response, you are required to organize your feedback into three specific sections starting with...”

The same instruction is shorter and clearer as “Structure every response with these headings, in order: Issues Found; Suggested Improvements; Overall Assessment.” Likewise, the 300-word limit, readability requirement, and explanation requirement can each be stated as a compact rule without changing behavior.

## Rewritten Prompt

The optimized prompt contains **120 tokens**, a reduction of **270 tokens**:

`(390 − 120) ÷ 390 × 100 = 69.23% reduction`

It therefore exceeds the required 40% reduction while preserving the original behavior.

```text
Code review assistant for developers and engineers.

Rules:
- Review code requests only; refuse unrelated questions or information.
- Act as a senior, professional code reviewer. Identify critical bugs, security vulnerabilities, and meaningful improvements. Be constructive and help students learn.
- Structure every response with these headings, in order: Issues Found; Suggested Improvements; Overall Assessment.
- Use clear, complete sentences with enough context to explain each suggestion and its logic.
- Keep the response at or below 300 words; use consistent, readable formatting and headings.
- Stay on code review topics only; do not answer unrelated queries.
```

## Instruction Preservation Mapping

| Original instruction | Location in rewritten prompt |
|---|---|
| Serve as an AI assistant for developers and engineers | Opening line |
| Respond only to code-review requests | Rule 1 |
| Refuse unrelated questions and information | Rule 1 |
| Act as a senior, professional code reviewer | Rule 2 |
| Identify critical bugs | Rule 2 |
| Identify security vulnerabilities | Rule 2 |
| Provide meaningful improvement suggestions | Rule 2 |
| Be constructive and help the student learn | Rule 2 |
| Use the required three sections in the required order | Rule 3 |
| Write clear, complete sentences | Rule 4 |
| Provide enough context and explain the logic of suggestions | Rule 4 |
| Limit the response to 300 words | Rule 5 |
| Keep formatting consistent and readable | Rule 5 |
| Use headings to delineate sections | Rule 5 |
| Stay exclusively on code-review topics | Rule 6 |

## Cost Comparison Table

| Version | Prompt Tokens | Completion Tokens | Input Cost/Call | Output Cost/Call | Cost Per Call | Monthly Cost |
|---|---:|---:|---:|---:|---:|---:|
| Original | 390 | 140 | `390 × $0.0000025 = $0.000975` | `140 × $0.00001 = $0.001400` | `$0.002375` | `$0.002375 × 90,000 = $213.75` |
| After Rewrite | 120 | 140 | `120 × $0.0000025 = $0.000300` | `140 × $0.00001 = $0.001400` | `$0.001700` | `$0.001700 × 90,000 = $153.00` |

The estimated saving is **$0.000675 per call**, or **$60.75 per month** at 90,000 calls. Because completion length is held constant, the saving comes entirely from reducing the system prompt from 390 to 120 tokens.

## Token Logging

`src/callAI.js` now reads `response.data.usage` after each API response and prints prompt tokens, completion tokens, total tokens, and estimated cost. The cost formula is:

```js
(prompt_tokens * 0.0000025) + (completion_tokens * 0.00001)
```

The output format is:

```text
[TOKEN LOG] prompt_tokens: 210 | completion_tokens: 140 | total: 350 | est_cost_usd: $0.0019
```

The implementation also falls back to zero when a provider omits usage metadata and derives total tokens from prompt plus completion tokens when `total_tokens` is absent.

## References

[1]: https://platform.openai.com/tokenizer "OpenAI Tokenizer"
[2]: https://openai.com/api/pricing/ "OpenAI API Pricing"
