# Module 01: AI Fundamentals & Context Engineering

| Field | Specification |
| :--- | :--- |
| **Sequence & Phase** | Position **1 of 8** — Phase 1: Core Foundations |
| **Estimated Duration** | **16.0 hours** (6 lab-centric lessons: 15% mental models / 25% trade-offs / 60% coding labs) |
| **Prerequisites** | TypeScript/JS, HTTP/REST, JSON, Git, Node.js 22+, API keys for ≥2 frontier providers (optional local Ollama for quantized checkpoints) |
| **Canonical Stack** | `@google/genai`, `openai` v7.x (Responses API), `@anthropic-ai/sdk` (Messages API), Zod, brief intro to Vercel AI SDK v7 (`STACK-LOCK.md`) |

---

## 1. Purpose & Strict Scope Boundaries
Module 01 replaces ad-hoc chat prompting with **Context Engineering**: treating prompts as typed, version-controlled TypeScript modules, managing finite transformer attention budgets against context rot, calibrating reasoning effort, enforcing strict JSON Schema/Zod constrained decoding, and architecting prefix-stable payloads for 90%–97.5% prompt-caching discounts.

* **In Scope:** Tokenization economics, prefill vs. decode physics, KV cache & context rot, provider-direct TypeScript SDKs (+ Vercel AI SDK v7 intro), reasoning effort controls & stateless thought signatures, Zod/JSON Schema structured outputs, prefix caching & compaction, prompts-as-code, `temperature`/`seed` limits, model pinning, and API data privacy/ZDR.
* **Deferred Elsewhere:** Multi-step agent loops & `AGENTS.md`/`SKILL.md` (**Module 02**); hybrid vector RAG & MCP connectors (**Module 03**); Generative UI & `ToolLoopAgent` (**Module 07**); CI-blocking Promptfoo suites & OWASP red teaming (**Module 08**).

---

## 2. Lesson Breakdown & Core Concepts

| Lesson | Hrs | Essential Core Topics |
| :--- | :---: | :--- |
| **1.1 Prefill, Decode, Tokens & Context Rot** | 2.0 | Subword tokenization (~4 chars / 0.6–0.8 words); compute-bound **prefill** vs. memory-bandwidth-bound **decode**; asymmetric output pricing (5× baseline on Gemini 4, Claude 5.x, GPT-6.x; 6× on GPT-5.6 Sol; 8.33× on Gemini 3.5 Flash-Lite); $n^2$ pairwise self-attention & **context rot** across 1M+ windows; `temperature` & `seed` non-determinism limits. |
| **1.2 Modern API Primitives Across Providers** | 2.5 | Thin provider SDKs (75.2% npm share: `openai` 32.3%, `@anthropic-ai/sdk` 24.8%, `@google/genai` 18.1%) vs. Vercel AI SDK v7 (20.4%, 5.0× LangChain JS); Gemini Interactions API, OpenAI Responses API (+3% SWE-bench lift vs. Chat Completions), Anthropic Messages API; OpenAI-compatible local inference via Ollama/vLLM. |
| **1.3 Steering Reasoning Models & Thought Signatures** | 2.5 | Deprecation of `"think step by step"` prompts (triggers `reasoning_extraction` refusals on Claude Opus 5.5); native controls (`thinking_level`, `reasoning.effort`, `thinking: { type: "adaptive", effort }`); thinking tokens billed at full output rates; stateless (`store: false`) preservation of unmodified encrypted thought signatures. |
| **1.4 Type-Safe Structured Outputs (Zod & JSON Schema)** | 3.0 | Grammar-constrained decoding (`response_format` on Gemini, `responses.parse` / `strict: true` + `additionalProperties: false` on OpenAI, tool/JSON schema patterns on Anthropic); discriminated unions (`anyOf`); separating output formatting from tool calling; handling independent safety refusals before `JSON.parse`. |
| **1.5 Prefix Architecture & Prompt Caching** | 3.0 | Static-first top-down prefix ordering; Gemini 4 **implicit-only caching** ($\ge 4,096$ tokens, 95% discount, zero write fee, 2,050-token trailing recompute window); Claude `cache_control: { type: "ephemeral" }` (5m 1.25× / 1h 2.0× write, max 4 breakpoints, 90%–97.5% read discount, Cache Diagnostics, mid-turn `clear_at: "next_user_message"`); OpenAI >272K long-context surcharges (2× input / 1.5× output) & compaction. |
| **1.6 Prompts-as-Code, Model Pinning & Governance** | 3.0 | Typed `prompts/*.ts` modules; immutable model snapshot pinning; instruction hierarchy (never concatenate untrusted user input into system prompts); API key isolation (`GOOGLE_API_KEY` overrides `GEMINI_API_KEY`; midnight PT quota resets); free vs. paid commercial training policies; ZDR (`store: false`) trade-offs. |

---

## 3. Key Architecture, Engineering Rules & Pitfalls

```text
[1. Model Config & Static Tool Definitions]     <-- Immutable prefix (cached)
[2. Developer System Instructions]              <-- Immutable prefix (cached)
[3. Shared Reference Context / Few-Shot]        <-- Immutable prefix (cached)
─────────────── Cache Breakpoint ───────────────
[4. Volatile Turn History / Timestamps / User]  <-- Uncached tail (changes every turn)
```

* **Trap 1 — 1M Context ≠ Perfect Recall:** Self-attention scales as $n^2$; retrieval and multi-hop reasoning degrade over long contexts (**context rot**). Actively budget and compact context.
* **Trap 2 — `max_output_tokens` Does Not Save Thinking Spend:** It is a hard infrastructure cutoff. A reasoning model can burn the entire budget thinking, returning empty text (`incomplete`) while billing full output rates for internal reasoning tokens.
* **Trap 3 — Early Dynamic Values Destroy Caching:** Putting a live timestamp or request ID in the system prompt invalidates 100% of downstream prefix cache hits byte-for-byte.
* **Trap 4 — Safety Refusals Bypass JSON Schemas:** Safety classifiers run outside constrained decoding and return explicit refusal payloads (`response.refusal` on OpenAI; `stop_reason: "refusal"` on Claude). Always inspect refusal fields before parsing JSON.
* **Trap 5 — Reasoning Termination & Stateless Replay:** Disabling thinking on Claude Opus 5.5 (`type: "disabled"`) returns HTTP 400. On OpenAI Chat Completions, `gpt-6-luna` requires `reasoning_effort: "none"` for tool calls. Under `store: false`, Gemini requires byte-identical replay of encrypted thought signatures.

---

## 4. Tooling & Trade-Offs Comparison

| Provider / Runtime | Primary API & SDK | Reasoning Control | Prompt Caching Model | State / ZDR Trade-Off |
| :--- | :--- | :--- | :--- | :--- |
| **Google Gemini 4** | Interactions API (`@google/genai`) | `thinking_level` (`low`–`xhigh`; no `minimal`) | Implicit only ($\ge 4,096$ tokens, 95% off, \$0 write fee, RAM 24h) | `store: true` (7d Enterprise); `store: false` disables `previous_interaction_id` & background jobs |
| **OpenAI GPT-6.x** | Responses API (`openai` v7.x) | `reasoning: { effort }` (`none`–`max`) | Automatic prefix cache + read discounts; >272K 2×/1.5× surcharge | `store: true` default; `store: false` supported for ZDR; native compaction |
| **Anthropic Claude 5.x** | Messages API (`@anthropic-ai/sdk`) | `thinking: { type: "adaptive", effort }` (mandatory on Opus 5.5) | Explicit `cache_control` (5m 1.25× / 1h 2.0× write; 90%–97.5% read off) | Client-managed history; mid-turn system injection after breakpoints |
| **Local (Ollama / vLLM)** | OpenAI-compatible HTTP | Model-dependent (Gemma 4, Qwen3.8, DeepSeek V4) | PagedAttention KV prefix reuse (vLLM) | Full data sovereignty; requires local GPU/VRAM |

---

## 5. Security, Governance & Dated Caveats
* **Deprecated SDKs & Pricing Shifts:** `@google/generative-ai` was deprecated **Nov 30, 2025** (use `@google/genai`). `gemini-4-carbon` introductory pricing (\$2/\$10) expired **Nov 30, 2026**, stepping up to **\$4.00 input / \$20.00 output per 1M tokens** on **Dec 1, 2026**.
* **Verified Late-2026 Pricing Baseline (Input / Output per 1M tokens):** Routers: `gpt-6-luna` (\$0.10/\$0.50), `claude-haiku-5.5` (\$0.10/\$0.50), `gemini-3.5-flash-lite` (\$0.30/\$2.50) · Mid/Workhorse: `gpt-6.1-terra` (\$1.00/\$5.00), `gpt-6-sol` (\$2.00/\$10.00), `gemini-4-carbon` (\$4.00/\$20.00) · Flagship: `gpt-6-astra` (\$8.00/\$40.00).
* **Instruction Hierarchy (`OWASP LLM01` / `LLM08`):** Strictly isolate untrusted user inputs and retrieved text inside user/tool roles beneath static system instructions.
* **Data Privacy (`OWASP LLM02`):** Free consumer/AI Studio tiers may allow prompt data to be used for model training; production workloads require paid commercial tiers and explicit ZDR (`store: false`) verification.

---

## 6. Practical Drills & Portfolio Mini-Project
* **Drills:** (1) Reasoning-effort cost/latency benchmark across providers; (2) Discriminated-union Zod bug triage across Gemini/OpenAI/Anthropic; (3) Cache-busting forensics moving dynamic timestamps from system header to user turn to verify >85% cache hit recovery; (4) Stateless multi-turn replay preserving encrypted thought signatures.
* **Milestone 1 (`prompt-bench` CLI):** TypeScript CLI running a 15-case fixture across ≥2 frontier APIs + 1 local Ollama checkpoint, enforcing strict Zod validation, calculating uncached vs. cached USD spend, verifying thought-signature preservation, and emitting a Markdown benchmark report.
* **Rubric:** *Pass:* 100% Zod validation (zero regex JSON extraction), pinned snapshots, >80% cache hits. *Production-Ready:* Discriminated unions, refusal guards, stateless thought-signature replay, per-turn spend logging.

---

## 7. Open Research Gaps
* **Anthropic Caching Token Floors:** Exact minimum integer token thresholds for Claude 5.5 / 5.2 were in an unrendered source table; verify against live Anthropic pricing docs.
* **Strict JSON Schema Ceilings:** Exact max property count, nesting depth limits, and official `zodTextFormat` export path were omitted from reviewed docs.
* **`@google/genai` TypeScript Union Narrowing:** Resolution of v1.34.0 beta stream/tool delta union bugs in v2.x/v3.x requires changelog verification.
* **GPT-6.2 Pricing & Gemini Interactions Batch API:** Exact per-token & >272K surcharge rates for GPT-6.2 Astra/Sol and Batch API availability on Interactions API remain unverified.

---

## 8. Curated Primary References
* Google AI Studio: [Latest Models](https://aistudio.google.com/docs/latest-model) · [Interactions API](https://aistudio.google.com/docs/interactions-overview) · [Thinking](https://aistudio.google.com/docs/thinking) · [Structured Output](https://aistudio.google.com/docs/structured-output) · [Context Caching](https://aistudio.google.com/docs/caching) · [`@google/genai` SDK](https://github.com/googleapis/js-genai)
* OpenAI Developers: [Migrate to Responses API](https://developers.openai.com/api/docs/guides/migrate-to-responses) · [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs) · [Reasoning Best Practices](https://developers.openai.com/api/docs/guides/reasoning-best-practices) · [Compaction](https://developers.openai.com/api/docs/guides/compaction) · [Prompts-as-Code](https://developers.openai.com/api/docs/guides/prompting)
* Anthropic: [Prompt Caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) · [Cache Diagnostics](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) · [Prompting Claude Opus 5.5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5) · [Effective Context Engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
* Ecosystem: [Zentor AI SDK Landscape 2026](https://zentor.ai/blog/ai-sdk-wars-npm-2026) · [vLLM Docs](https://docs.vllm.ai/en/latest/)
