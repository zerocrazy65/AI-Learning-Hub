# Module 07: AI Application Building (Capstone Part 1 — Build)

| Field | Specification |
| :--- | :--- |
| **Sequence & Phase** | Position **7 of 8** — Phase 3: Full-Stack Production Capstone Part 1 |
| **Estimated Duration** | **22.0 hours** (6 lessons: 15% mental models / 25% trade-offs / 60% coding labs) |
| **Prerequisites** | **Modules 01, 02, 03, 05, 06**, advanced React/Next.js App Router, TypeScript, Node.js 22+ ESM, PostgreSQL |
| **Canonical Stack** | **Vercel AI SDK v7** (`streamText`, `Output.object()`, `ToolLoopAgent`, `toolApproval`, `isStepCount()`, `isToolUIPart()`, `WorkflowAgent`), `@google/genai`, `openai` v7.x, `@anthropic-ai/sdk`, **Stateless MCP `2026-07-28`** (`@modelcontextprotocol/sdk`), PostgreSQL JSONB (`STACK-LOCK.md`) |

---

## 1. Purpose & Strict Scope Boundaries
Module 07 is the **Build** half of the two-part production capstone. It replaces no-code "vibe coding" with full-stack TypeScript engineering: a zero-trust Backend-for-Frontend (BFF), SSE Generative UI streaming, reusable `ToolLoopAgent` orchestration, centralized HITL approvals, durable background workflows, horizontally scalable **stateless MCP `2026-07-28`** servers, and ephemeral-token WebRTC voice.

* **In Scope (Build):** Four-Zone BFF & secret isolation, provider-direct SDKs vs. **Vercel AI SDK v7** (with v6 delta notes), SSE streaming & canonical `UIMessage` persistence, Generative UI tool cards, `ToolLoopAgent` + Anthropic ACI tool engineering, centralized `toolApproval` + HMAC replay defense + `WorkflowAgent`, stateless MCP `2026-07-28` server development, multimodal Files API routing, WebRTC voice barge-in, and integration of **M3** Hybrid RAG, **M5** `DESIGN.md` tokens / C2PA disclosure UI, and **M6** AST-guarded SQL tools.
* **Deferred to Module 08 (Ship):** Production AI Gateways (Vercel/Cloudflare), fallback chains, SHA-256 caching, 402/429 budget caps, CI-blocking Promptfoo suites, OWASP 2026 red teaming, OpenTelemetry/Langfuse dashboards, Fluid Compute / vLLM hosting, and full EU AI Act launch runbooks.

---

## 2. Lesson Breakdown & Core Concepts

| Lesson | Hrs | Essential Core Topics |
| :--- | :---: | :--- |
| **7.1 Production SDKs & Four-Zone BFF** | 3.0 | Production JS/TS adoption (75.2% thin provider SDKs, 20.4% Vercel `ai` = 5.0× LangChain JS); **Four-Zone Architecture** & absolute server-side secret isolation (HTTP 401 on unauthenticated traffic, zero keys in client bundles); dynamic model swapping; **AI SDK v6 → v7** migration (`streamObject` → `Output.object()`, `needsApproval` → `toolApproval`, `stepCountIs` → `isStepCount`, `system` → `instructions`, `isToolOrDynamicToolUIPart` → `isToolUIPart`). |
| **7.2 Streaming UIs, Persistence & Generative UI** | 4.0 | Perceived TTFT & Server-Sent Events (`streamText` + `Output.object()`); **canonical `UIMessage`** (`parts: UIMessagePart[]` retaining tool lifecycle states) vs. ephemeral `ModelMessage`; persisting `UIMessage[]` to PostgreSQL JSONB inside `toUIMessageStreamResponse()` `onFinish`; decoupled `useChat` transports (`DefaultChatTransport`, `DirectChatTransport`, `AbstractChat` + `experimental_throttle`); automatic tool-input streaming (`input-streaming` → `output-available`) into typed React Generative UI cards (Citation Drawers from M3, SQL/Chart Cards from M6, `DESIGN.md` + C2PA badges from M5). |
| **7.3 Reusable `ToolLoopAgent` & ACI Engineering** | 4.0 | `ToolLoopAgent` with typed `callOptionsSchema` + `prepareCall` injecting server-verified `userId`/`tenantId` without mutating static tool prefixes; explicit loop ceilings (`stopWhen: isStepCount(n)`); **Anthropic ACI** poka-yoke Zod schemas (absolute paths, enums, per-tool `strict: true`), junior-developer docstrings, structured JSON error resubmission, and `repairToolCall`. |
| **7.4 HITL Approvals & Durable Execution** | 3.5 | Centralized **`toolApproval`** (`'user-approval'`, `'approved'`, `'denied'`) replacing deprecated per-tool `needsApproval`; `tool-approval-request` stream part → interactive UI card → `addToolApprovalResponse()`; **HMAC-signed replay defense** binding approval ID, call ID, tool name & args; durable execution via **Workflow DevKit `WorkflowAgent`** (`'use workflow'`) and Gemini `background: true` (`last_event_id` resumable SSE). |
| **7.5 Building a Stateless MCP Server (`2026-07-28`)** | 4.5 | Stateless **Streamable HTTP** JSON-RPC POST (retires `Mcp-Session-Id`, `initialize`, `ping`, and deprecates HTTP+SSE/Roots/Sampling/Logging); `_meta` `io.modelcontextprotocol/protocolVersion` negotiation; `Mcp-Method`/`Mcp-Name` gateway routing headers; `server/discover` returning `CacheableResult` (`ttlMs`, `cacheScope`); **SEP-2567** server-minted opaque state handles; Multi Round-Trip Requests (`input_required`); `subscriptions/listen`; OAuth **RFC 9207 `iss`** validation & **Client ID Metadata Documents (CIMD)** replacing DCR. |
| **7.6 Multimodal Uploads & Realtime Voice** | 3.0 | Avoiding ~33% base64 JSON inflation & cache busting; routing thresholds (**Gemini Files API** 2 GB/file, 48h TTL for >100 MB requests or >50 MB PDFs; **OpenAI** >10 MiB inline → Files API up to 512 MB; **Anthropic** `toFile()` with `expires_in_seconds`); static file URIs placed *before* prompts for 95% caching; **UDP WebRTC** (browsers/mobile) vs. TCP WebSockets (server/IVR) vs. SIP; 4-step **ephemeral token handshake**; 4-state barge-in machine (`LISTENING → SPEAKING → BARGE_IN → RECOVERING`) + `turnId`/`idempotencyKey` stale-tool cancellation. |

---

## 3. Key Architecture, Engineering Rules & Pitfalls

```text
[Zone 1: Browser Client — ZERO API Keys]
  useChat<WorkspaceUIMessage>() · Generative UI Cards (M3/M5/M6) · HITL Approve/Reject UI
                 │ SSE Stream / HTTP POST (or Ephemeral-Token WebRTC for Voice)
═════════════════╪════════════════════ Server Trust Boundary ════════════════════
[Zone 2: Server BFF & Agent Runtime (Next.js App Router, Node.js 22+ ESM)]
  getUser() Auth · convertToModelMessages(uiMessages) · ToolLoopAgent · HMAC toolApproval
        ┌────────┴────────┐
        ▼                 ▼
[Zone 3: PostgreSQL]   [Zone 4: External Services]
  chat_threads (JSONB)   Frontier LLM APIs (Gemini / OpenAI / Anthropic)
  doc_chunks (M3 RAG)    Stateless MCP 2026-07-28 Servers (load-balanced)
  Curated Views (M6)
  mcp_state_handles
```

* **Trap 1 — Persisting `ModelMessage[]` Permanently Breaks Generative UI:** `convertToModelMessages()` is a **lossy, one-way conversion** that strips tool card states, approval records, and citations. Always persist canonical `UIMessage[]` in PostgreSQL JSONB inside `onFinish`.
* **Trap 2 — Prompt-Only Authorization ("Confused Deputy"):** Never enforce tenant isolation in system prompts. Extract `userId`/`tenantId` from verified server sessions, inject via `prepareCall` / `toolsContext`, and enforce inside tool handlers + PostgreSQL `SET LOCAL app.tenant_id`.
* **Trap 3 — Default Step Limits Diverge:** Standalone `streamText` defaults to **1 step** (halts after tool call without synthesizing a reply), while `ToolLoopAgent` defaults to **20 steps** (risks runaway spend). Always specify `stopWhen: isStepCount(n)`.
* **Trap 4 — MCP State Handles Are Names, Not Bearer Tokens (SEP-2567):** Always re-authenticate the caller and verify ownership against the handle record on every invocation; treat third-party MCP tool annotations (like `readOnly`) as untrusted.
* **Trap 5 — Gemini `background: true` Requires `store: true`:** Combining `background: true` with `store: false` returns HTTP 400 and imposes 1–55 day server retention (conflicting with strict ZDR).

---

## 4. Tooling & Trade-Offs Comparison

| Architectural Decision | Option A | Option B |
| :--- | :--- | :--- |
| **SDK Strategy** | **Provider-Direct (`openai`, `@anthropic-ai/sdk`, `@google/genai`)** — 75.2% installs; immediate access to native cache/thinking/files primitives | **Vercel AI SDK v7** — 20.4% installs (5× LangChain JS); unified streaming, `useChat`, Generative UI, `ToolLoopAgent`, `toolApproval` |
| **Voice Transport** | **UDP WebRTC** — mandatory for browser/mobile; built-in AEC, jitter buffer, no TCP head-of-line blocking | **TCP WebSockets / SIP** — server-to-server backends and telephony trunks (higher jitter on lossy mobile links) |
| **MCP Transport** | **Stateless Streamable HTTP (`2026-07-28`)** — scales horizontally behind round-robin load balancers & serverless | **Legacy Stateful HTTP+SSE (`Mcp-Session-Id`)** — **obsolete/deprecated**; fails under stateless horizontal scaling |

---

## 5. Security, Governance & Dated Caveats
* **MCP OAuth Mix-Up Defense (RFC 9207):** Always validate the returned `iss` claim against the authorization server issuer before redeeming OAuth codes; use CIMD HTTPS metadata URLs instead of deprecated Dynamic Client Registration (RFC 7591).
* **Voice Race Conditions:** Mid-sentence barge-in leaves async tool calls in flight; discard any tool response whose `turnId` no longer matches the active turn.
* **M5 UI Handoff:** Include `DESIGN.md` design tokens and EU AI Act Art. 50 / C2PA disclosure components inside the M7 workspace so **Module 08** can audit and deploy them end-to-end.

---

## 6. Practical Drills & Portfolio Mini-Project
* **Drills:** (1) Provider-swappable Next.js SSE streaming route in AI SDK v7; (2) Interactive Approve/Reject tool card with HMAC replay verification; (3) Stateless MCP `2026-07-28` server over Streamable HTTP with `server/discover` and SEP-2567 cursor handles.
* **Milestone 5 (Full-Stack Multi-Tool AI Developer Workspace):** Next.js/TypeScript app with persistent `UIMessage` JSONB threads, Generative UI streaming cards styled with M5 `DESIGN.md` tokens + C2PA/disclosure UI, a `ToolLoopAgent` orchestrating M3 Hybrid RAG, M6 governed PostgreSQL analytics, and a custom stateless MCP `2026-07-28` server behind centralized `toolApproval` and BFF secret isolation.
* **Rubric (Gate 4):** *Pass:* SSE streaming with `UIMessage`/`ModelMessage` separation; stateless MCP `2026-07-28` compliance; server-side auth & secret isolation. *Production-Ready:* Horizontally replicated stateless MCP behind a proxy, RFC 9207/CIMD OAuth, HMAC-signed `toolApproval`, and multimodal Files API routing.

---

## 7. Open Research Gaps
* **Voice Model Slug Instability:** OpenAI docs/guides diverge across `gpt-live-1`, `gpt-live-1.1`, `gpt-realtime-2`, and `gpt-realtime-2.1`; Google docs span `gemini-3.8-live` vs. `Gemini 4 Live` (`gemini-4-live-translate`). Abstract all voice/background slugs into `.env`.
* **Confounded Voice Latency Benchmarks:** Vendor tests claiming OpenAI Realtime is 8× faster than Gemini Live compared UDP WebRTC vs. TCP WebSockets; run transport-controlled benchmarks.
* **`@google/genai` Interactions API Status & Background Modalities:** M1 cites Interactions API GA (June 2026) while M7 cites `v1beta`; field reports show `background: true` rejecting image/audio on certain slugs (`gemini-3.8-flash-agent`). Run pre-flight smoke tests.
* **MCP SDK & Gateway Realtime Parity:** Verify active `@modelcontextprotocol/sdk` releases against the `2026-07-28` JSON Schema; `@ai-sdk/gateway` Realtime currently targets Node.js WebSockets only (omitting browser WebRTC/barge-in).

---

## 8. Curated Primary References
* Vercel AI SDK: [AI SDK Docs](https://ai-sdk.dev/docs/introduction) · [Streaming Foundations](https://ai-sdk.dev/docs/foundations/streaming) · [AI SDK 6 Release](https://vercel.com/blog/ai-sdk-6) · [Zentor JS AI SDK Study 2026](https://zentor.ai/blog/ai-sdk-wars-npm-2026)
* MCP `2026-07-28`: [MCP 2026-07-28 Specification](https://modelcontextprotocol.io/specification/2026-07-28) · [MCP Changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) · [Launch Blog](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
* Provider SDKs & Voice: [`@google/genai` Repo](https://github.com/googleapis/js-genai) · [`openai-node` Repo](https://github.com/openai/openai-node) · [OpenAI Agents JS](https://openai.github.io/openai-agents-js/) · [Anthropic Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
