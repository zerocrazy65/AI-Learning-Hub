# Canonical Tech Stack & Cross-Module Standards (`STACK-LOCK.md`)

> **Single Source of Truth:** This document reconciles all SDK versions, OWASP 2026 codes, protocol specifications, and cross-module handoffs across the 8 modules. **`STACK-LOCK.md` governs all curriculum guides in `curriculum/` and all hands-on labs.**

---

## 1. Core Runtime, Language & SDK Versions (Late 2026)

| Layer | Canonical Standard | Notes & Reconciled Drift |
| :--- | :--- | :--- |
| **Runtime & Language** | **TypeScript**, **Node.js 22+ (ESM)**, **React / Next.js App Router**, **Zod** | Python is referenced only where server-side data science sandboxes (Module 6) or evaluation tooling require it. |
| **Multi-Provider AI SDK** | **Vercel AI SDK v7** (`ai` v7.x) | **Reconciles Master/M2/M6/M8 (v6) vs. M7 (v7).** Use v7 APIs as primary: `output: Output.object({ schema })`, centralized `toolApproval`, `isStepCount(n)`, `instructions`, `isToolUIPart()`, and `WorkflowAgent` (`@ai-sdk/workflow`). Legacy v6 equivalents (`streamObject`, `needsApproval`, `stepCountIs`, `system`, `DurableAgent`) are noted as migration callouts only. |
| **Google SDK** | **`@google/genai`** (v3.x; legacy `@google/generative-ai` deprecated Nov 30, 2025) | **Reconciles M1 (`v2.21.0`, Interactions API GA) vs. M7 (`v3.2.0`, Interactions API `v1beta`).** Always import `@google/genai`; verify Interactions API GA vs. `v1beta` stability and `background: true` modality support against live AI Studio docs before lab release. |
| **OpenAI SDK & API** | **`openai` v7.x** using the **Responses API** | **Reconciles M1 (`v4.x+` typo) vs. Master (`v7.x`).** Prefer Responses API over legacy Chat Completions for agentic workloads. |
| **Anthropic SDK & API** | **`@anthropic-ai/sdk`** using the **Messages API** | Explicit `cache_control: { type: "ephemeral" }` breakpoints, adaptive thinking (`thinking: { type: "adaptive", effort }`), and `code_execution_20260521`. |
| **Database & Vector Engine** | **PostgreSQL 17+** with **`pgvector` 0.8.4+** (0.8.7 recommended; avoids pre-0.8.3 HNSW vacuum corruption) | Use `halfvec` (FP16, up to 4,000d HNSW) + `tsvector` GIN + SQL Reciprocal Rank Fusion ($k = 60$) + `FORCE ROW LEVEL SECURITY` + `WITH (security_invoker = true)` views (PG 15+). |
| **In-Browser Analytics** | **DuckDB-Wasm 2.0** (`@duckdb/duckdb-wasm` pinned to `1.32.0` or `>=1.33.1-dev64.0`) | Avoid `1.33.1-dev57.0` (OPFS write-loss bug). Self-host npm bundles (`base` / `threads`) rather than relying on CDN SRI hashes (not published in official DuckDB 2.0 docs). |
| **Protocol Standard** | **Model Context Protocol (MCP) `2026-07-28` Specification** | **Stateless Streamable HTTP only.** Retires `Mcp-Session-Id`, `initialize`/`initialized` handshake, and legacy HTTP+SSE. Uses `server/discover` (`CacheableResult`), `_meta` negotiation, `Mcp-Method`/`Mcp-Name` headers, SEP-2567 opaque state handles, and OAuth with RFC 9207 `iss` validation + CIMD. |
| **Evaluation & Observability** | **Promptfoo** (Git-tracked CI gates & agent red teaming) + **OpenTelemetry GenAI SemConv** (`weaver`) + **Langfuse** (production tracing & feedback) | Replaces deprecated vendor-hosted eval consoles (Anthropic Console Workbench sunset Aug 2026; OpenAI hosted Evals sunset Nov 30, 2026). |

---

## 2. Vercel AI SDK v6 → v7 Migration Reference

| Capability | Legacy v6 (Deprecated in Curriculum) | Canonical v7 (Use in Labs & Capstone) |
| :--- | :--- | :--- |
| Structured Streaming | `streamObject()` / `generateObject()` | `streamText({ output: Output.object({ schema }) })` |
| Human-in-the-Loop Gate | Per-tool `needsApproval: true` | Centralized loop-level `toolApproval` (`'user-approval'` \| `'approved'` \| `'denied'`) |
| Loop Step Cap | `stopWhen: stepCountIs(n)` | `stopWhen: isStepCount(n)` |
| System Prompt Field | `system` | `instructions` |
| Generative UI Part Guard | `isToolOrDynamicToolUIPart()` | `isToolUIPart()` |
| Durable Agent Runtime | `DurableAgent` | `WorkflowAgent` (`'use workflow'`) |

---

## 3. Canonical Security, Legal & Provenance Taxonomies

### OWASP Top 10 for LLM Applications (2026)
> **Reconciles M2's outdated `LLM06 / ASI06` collision and M8's 4 missing items.**

| ID | Risk Name | Primary Module Coverage |
| :--- | :--- | :--- |
| **LLM01** | Prompt Injection (Direct & Indirect) | M1 (mental model), M3 (RAG), M4 (docs), M6 (SQL), M8 (red teaming) |
| **LLM02** | Sensitive Information Disclosure | M1 (ZDR/privacy), M4 (transcripts), M6 (views), M8 (OTel `should_capture_content`) |
| **LLM03** | **Excessive Agency** *(moved up from 2025 LLM06)* | M2 (HITL approvals), M7 (`toolApproval`), M8 (trajectory red teaming) |
| **LLM04** | Supply Chain | M4 (`/llms.txt` slopsquatting), M8 (dependency & MCP audits) |
| **LLM05** | Data and Model Poisoning | M3 (retrieval poisoning), M8 (CI regression & drift checks) |
| **LLM06** | **Unbounded Consumption** | M1 (token economics), M2/M7 (`stopWhen` caps), M8 (AI Gateway rate limits & 402 caps) |
| **LLM07** | Misinformation | M3 (grounding & abstention), M4 (4-pass PR audit), M8 (faithfulness rubrics) |
| **LLM08** | Hidden Context Exposure | M1 (instruction hierarchy), M8 (red-team extraction probes) |
| **LLM09** | Vector and Embedding Weaknesses | M3 (inversion, GDPR Art. 33, jamming, membership inference), M8 |
| **LLM10** | Improper Output Handling *(moved down to #10)* | M6 (AST SQL & CWE-1236 CSV escaping), M8 (XSS/DOM sanitization) |

### OWASP Top 10 for Agentic Applications (2026)
`ASI01` Goal Hijack · `ASI02` Tool Misuse · `ASI03` Identity & Privilege Abuse (BOLA/BFLA) · `ASI04` Agentic Supply Chain · `ASI05` Unexpected Code Execution (RCE) · `ASI06` Memory & Context Poisoning · `ASI07` Insecure Inter-Agent Communication · `ASI08` Cascading Failures · `ASI09` Human-Agent Trust Exploitation · `ASI10` Rogue Agents.

### Regulatory & Legal Baselines
* **EU AI Act Article 50 (Regulation (EU) 2024/1689 & Digital Omnibus (EU) 2026/1744):** Entered legal force **August 2, 2026**; pre-existing provider marking grace period expired **December 2, 2026**. Article 99 fines reach **€15M or 3% of global annual turnover** (higher for non-SMEs; lower for SMEs). Disclosures under Art. 50(5) must appear **at first interaction** (never buried in footers or ToS).
* **U.S. Copyright Office (USCO) Part 2 Report (Jan 29, 2025):** Prompts alone do **not** confer copyright; perceptible human creative authorship/arrangement is required. There is **no legal "30% modification rule."**
* **Dual-Layer Media Provenance:** Combine **C2PA v2.5** cryptographic JUMBF manifests (preserving via edge CDN rules, TTL ≤ 30 days) with **Google DeepMind SynthID** imperceptible watermarks (May 19, 2026 OpenAI–Google alignment).

---

## 4. Reconciled Cross-Module Sequence & Handoffs

```text
Phase 1 (Strict Order):   M1 (Fundamentals) ──► M3 (RAG & Knowledge) ──► M2 (Workflows & Harnesses)
                                                                                 │
Phase 2 (Independent):    ┌──────────────────────┬───────────────────────────────┴──────────────────────┐
                          ▼                      ▼                                                      ▼
                  M4 (Docs-as-Code)      M6 (Data & Text-to-SQL)                              M5 (Design & Media)
                          │                      │                                                      │
                          └──────────────────────┴───────────────────────────────┬──────────────────────┘
                                                                                 ▼
Phase 3 (Capstone):                                           M7 (Build Full-Stack App) ──► M8 (Deploy, Eval, Secure)
```

* **Reconciled Handoffs:**
  * **M1 → M2:** M1 introduces provider-direct SDKs *and* briefly introduces Vercel AI SDK v7 so M2 can use `generateText`/`Output.object()` without a prerequisite gap.
  * **M2 Prerequisites:** Explicitly includes **Docker** (for self-hosted n8n Queue Mode).
  * **M4 ↔ M2:** M4 is taken *after* M2; M4 does not feed prerequisites backward into M2, though M4's Diátaxis/Vale discipline can optionally lint `AGENTS.md` and `SKILL.md` repos.
  * **M6 ↔ M5:** Phase 2 tracks are strictly independent; M6 has **no prerequisite on M5** (C2PA on Claude execution artifacts is only a cross-reference to M5).
  * **M5 & M6 → M7 → M8:** M7's full-stack capstone explicitly integrates **M1** schemas/caching, **M2** agent patterns, **M3** PostgreSQL hybrid RAG, **M5** `DESIGN.md` tokens & C2PA/Article 50 disclosure UI, and **M6** AST-guarded PostgreSQL analytical views (while keeping client-side DuckDB-Wasm as a standalone M6 Studio or optional M7 tab). M8 audits and deploys that exact M7 workspace.
  * **Model Pinning Rule:** Always pin immutable late-2026 model snapshots via `.env` variables (never legacy 2024 snapshots like `claude-3-5-sonnet-20241022` or retired endpoints such as `o3-deep-research`, `sonar-deep-research`, `dall-e-3`, `gpt-image-1`, `gpt-image-1.5`).
