# Module 02: AI Planning & Workflow Design

| Field | Specification |
| :--- | :--- |
| **Sequence & Phase** | Position **3 of 8** — Phase 1: Core Foundations *(follows Module 03)* |
| **Estimated Duration** | **16.0 hours** (6 lessons: 15% mental models / 25% trade-offs / 60% coding labs) |
| **Prerequisites** | **Module 01** (Context Engineering, Zod), **Module 03** (Grounded RAG & MCP), Git branching/PRs, **Docker** (for self-hosted n8n Queue Mode) |
| **Canonical Stack** | TypeScript (Node.js 22+ ESM), **Vercel AI SDK v7** (`generateText`, `Output.object()`, `isStepCount()`), `AGENTS.md`, `SKILL.md` (`skills-ref`), Playwright MCP, n8n v2.6+, Zapier MCP, optional LangGraph.js / Mastra (`STACK-LOCK.md`) |

---

## 1. Purpose & Strict Scope Boundaries
Module 02 replaces speculative, unconstrained autonomous loops with **deterministic composable workflows**, standardized repository context (`AGENTS.md`), portable progressive-disclosure skills (`SKILL.md`), multi-session coding harnesses (Plan-Build-Verify), and hybrid visual-SaaS + code-first automation pipelines protected by human-in-the-loop (HITL) approval gates.

* **In Scope:** Deterministic workflow patterns vs. autonomous loops, Linux Foundation `AGENTS.md` & `SKILL.md` standards, long-running coding harnesses (`feature_list.json`, `init.sh`, Playwright MCP QA), visual SaaS plumbing (n8n Queue Mode, Zapier MCP, Google Workspace Studio), stateful TypeScript orchestration (`thread_id` checkpointers, interrupt/resume), and fair-code licensing boundaries.
* **Deferred Elsewhere:** Base token economics & prompt caching (**Module 01**); vector RAG & knowledge MCP setup (**Module 03**); full-stack streaming UI, `ToolLoopAgent` & authoring stateless MCP servers (**Module 07**); CI eval suites & OWASP red teaming (**Module 08**).

---

## 2. Lesson Breakdown & Core Concepts

| Lesson | Hrs | Essential Core Topics |
| :--- | :---: | :--- |
| **2.1 Composable Agentic Patterns** | 2.5 | 7-step autonomy/cost spectrum (Deterministic Code → Chaining → Routing → Parallel Sectioning/Voting via `Promise.all` → Orchestrator-Workers → Evaluator-Optimizer with `MAX_ITERATIONS = 3` → Autonomous Loops with `stopWhen: isStepCount(n)`); cost-aware tier routing (low-cost routers escalating to flagship models). |
| **2.2 Repository Context (`AGENTS.md`)** | 2.5 | Linux Foundation AAIF `AGENTS.md` spec (Dec 9, 2025); monorepo nearest-file precedence; `<200`-line empirical heuristic; OpenAI Codex 32 KiB cap; Cursor `.cursor/rules/*.mdc` (<500 lines); Claude Code v2.1.277 `CLAUDE.local.md` shadowing trap (fix via `@AGENTS.md` import); Antigravity CLI (`agy`) replacing discontinued free-tier Gemini CLI (June 18, 2026). |
| **2.3 Portable Agent Skills (`SKILL.md`)** | 3.0 | LF Projects `SKILL.md` 3-tier progressive disclosure (~100 tokens YAML frontmatter at boot → full Markdown body on trigger → bundled `scripts/`/`references/`/`assets/`); `skills-ref validate` CLI; 60/40 train/validation trigger description tuning (>90% precision/recall). |
| **2.4 Long-Running Coding Harnesses** | 3.0 | Mitigating 4 unconstrained-agent failure modes (premature completion, undocumented broken states, wasted discovery, unverified UI); workspace artifacts (`init.sh`, `claude-progress.txt`, Git rollback checkpoints, `feature_list.json`); 6-step session startup/handoff protocol; Anthropic's 3-persona separation (**Planner / Generator / Evaluator** driving Playwright MCP). |
| **2.5 Visual SaaS Plumbing** | 2.5 | n8n Queue Mode (Redis + PostgreSQL + worker scaling, Code nodes for deterministic sanitization, decoupled 2-workflow HITL pattern, Sustainable Use License constraints); Zapier MCP (Streamable HTTP, 15 static meta-tools, Managed vs. Agentic modes); Google Workspace Studio (`"Ask NotebookLM"` / Gemini Notebook flows). |
| **2.6 Hybrid Glue + Stateful Code Agents** | 2.5 | Event-driven SaaS-to-code HTTP handoffs via `thread_id`; stateful TypeScript runtimes (LangGraph.js `StateGraph`, `interrupt()` / `Command({ resume })`, `recursionLimit`, PostgreSQL checkpointers & `ea_locks`; Mastra v1.0 suspend/resume); enforcing idempotency across resumed nodes. |

---

## 3. Key Architecture, Engineering Rules & Pitfalls

```text
[External Trigger: GitHub Webhook / n8n / Zapier]
                       │  (Deterministic payload sanitization + auth)
                       ▼
[TypeScript Planning Runtime (Vercel AI SDK v7 / StateGraph)]
   ├── Reads grounded context (Module 3 RAG / MCP) + AGENTS.md / SKILL.md
   ├── Emits structured Spec (Output.object + Zod)
   ▼
[HITL Approval Gate (Slack / UI)] ──► Rejected: halt & log
   │ Approved (thread_id resume)
   ▼
[Isolated Container Harness: init.sh + feature_list.json + Git Checkpoint]
   └──► Generator writes code ──► Playwright MCP Evaluator verifies ──► Open PR
```

* **Trap 1 — Over-Engineering Autonomous Loops:** Default to the simplest deterministic pattern (chain/router/parallel). Remember output/thinking tokens cost ~5× input tokens across frontier tiers—unbounded loops burn budgets fast.
* **Trap 2 — `CLAUDE.local.md` Shadowing:** In Claude Code v2.1.277, a local `CLAUDE.local.md` can shadow `AGENTS.md` unless explicitly imported (`@AGENTS.md`).
* **Trap 3 — LangGraph.js `interrupt()` Node-Restart Idempotency:** Resuming after `interrupt()` re-executes the interrupted node from its top. Any side effect placed *before* `interrupt()` will execute twice unless guarded by an idempotency lock (`ea_locks`) or placed in a separate node.
* **Trap 4 — `<200`-Line `AGENTS.md` Is a Heuristic, Not a Hard Spec:** The AAIF spec imposes no line limit, but exceeding ~200 lines causes context dilution and instruction drift across coding agents.
* **Trap 5 — Queuing Tool False-Completion Strings:** Async webhook/queue tools must return explicit `"queued / pending_approval"` states, never `"completed"`, or the agent will prematurely declare victory.

---

## 4. Tooling & Trade-Offs Comparison

| Tool / Pattern | Best Use Case | Key Constraint / Risk |
| :--- | :--- | :--- |
| **Vercel AI SDK v7 Workflows** | Deterministic chains, routers, parallel voting, typed `Output.object()` | Stateless by default; pair with `WorkflowAgent` (M7) or DB checkpointer for long pauses |
| **n8n (Self-Hosted Queue Mode)** | Visual SaaS triggers, webhooks, Slack HITL, Redis/Postgres scale | **Sustainable Use License (SUL)** prohibits multi-tenant commercial SaaS resale without enterprise license |
| **Zapier MCP (Streamable HTTP)** | Rapid access to 9,000+ SaaS apps via 15 static meta-tools | No cursor-paginated `read_bulk` or async callbacks; promotional free tasks end **Jan 5, 2027** |
| **LangGraph.js / Mastra v1.0** | Cyclic graphs, `thread_id` persistence, multi-day suspend/resume | Higher complexity than thin SDKs; enforce `recursionLimit` and idempotency around `interrupt()` |

---

## 5. Security, Governance & Dated Caveats
* **OWASP 2026 Alignment (Corrected per `STACK-LOCK.md`):**
  * **`LLM03` Excessive Agency:** Enforce HITL approvals and step/budget ceilings on every external mutation.
  * **`LLM01` Prompt Injection & `ASI05` Unexpected Code Execution:** Run autonomous coding harnesses inside isolated Docker containers with restricted egress.
  * **`ASI03` Identity & Privilege Abuse / `ASI06` Memory & Context Poisoning:** Scope Zapier/MCP tokens tightly and audit `create_zapier_skill` or persistent memory writes to prevent backdoors.
* **Dated Transitions:** Gemini CLI free/Pro tier ended **June 18, 2026** (use Antigravity CLI `agy` or Claude Code); Zapier Next Gen Zaps entered paid beta **Dec 1, 2026**; Zapier MCP promotional free tasks end **Jan 5, 2027**; NotebookLM renamed to **Gemini Notebook** **July 16, 2026** (Workspace Studio `"Ask NotebookLM"` label may update).

---

## 6. Practical Drills & Portfolio Mini-Project
* **Drills:** (1) Refactor an unbounded agent loop into a deterministic router + parallel voting workflow; (2) Author a monorepo `AGENTS.md` (<200 lines) and verify precedence; (3) Package a `SKILL.md` directory validated via `skills-ref` with 60/40 trigger fixtures; (4) Wire an n8n/Slack HITL approval pause.
* **Milestone 3 (Spec-to-PR Developer Workflow Harness):** Hybrid pipeline receiving GitHub issue webhooks via n8n, generating a structured spec with a TypeScript planner, pausing for Slack HITL approval, and booting an isolated Docker harness (`init.sh`, `AGENTS.md`, `SKILL.md`, `feature_list.json`) to implement, run Playwright/unit tests, and open an annotated PR.
* **Rubric (Gate 2):** *Pass:* `AGENTS.md` <200 lines; `SKILL.md` passes `skills-ref`; external writes pause for human approval. *Production-Ready:* >90% trigger precision/recall on 60/40 fixtures; Docker isolation; idempotent `thread_id` resume.

---

## 7. Open Research Gaps
* **Coding Agent CLI Sandboxing Flags:** Exact late-2026 OS/container sandboxing CLI flags for Claude Code, OpenAI Codex CLI, and Cursor were absent from reviewed sources.
* **Mastra v1.0 Production Signatures & Benchmarks:** Full v1.0 suspend/resume TypeScript signatures, license terms, and neutral latency benchmarks vs. LangGraph.js remain unverified.
* **n8n Native HITL Tool Regression:** An unverified forum post reported approved AI tools failing to execute in n8n v2.27.5 vs. v2.6.0; verify against current n8n changelogs before lab distribution.
* **Unverified Vendor Claim:** Zapier's claim of Next Gen Zaps saving 100,000 tasks/week lacks published methodology.

---

## 8. Curated Primary References
* Standards: [AGENTS.md Specification (Linux Foundation)](https://agents.md/) · [Agent Skills Specification (`SKILL.md`)](https://agentskills.io/specification) · [Optimizing Skill Descriptions](https://agentskills.io/skill-creation/optimizing-descriptions)
* Anthropic Research: [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents) · [Effective Harnesses for Long-Running Agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) · [Harness Design for Long-Running Apps](https://www.anthropic.com/research/harness-design-long-running-apps)
* Frameworks & Automation: [Vercel AI SDK Workflow Patterns](https://ai-sdk.dev/docs/agents/workflows) · [Zapier MCP Help Center](https://help.zapier.com/hc/en-us/articles/48308034391821-What-is-Zapier-MCP) · [n8n vs. LangGraph](https://n8n.io/vs/langgraph/) · [Mastra AI Agent Framework](https://mastra.ai/articles/ai-agent-framework) · [Google Workspace Studio + NotebookLM](https://workspaceupdates.googleblog.com/2026/05/notebooklm-in-workspace-studio.html)
