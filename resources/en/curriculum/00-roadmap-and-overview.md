# AI Learning Hub — Curriculum Roadmap & Program Overview

## 1. Program Mission & Target Audience
The **AI Learning Hub** transforms introductory, no-code workplace AI certificates (~8–13 hours of chat prompts) into a **132-hour structured engineering curriculum** (**150–170 hours** with portfolio projects) for **Web Developers** (TypeScript, Node.js 22+, React/Next.js, Zod, PostgreSQL).

* **Target Level:** Advanced Beginner to Production-Ready Intermediate AI Engineer.
* **Instructional Mix (Every Module):** 15% Mental Models · 25% Architecture & Trade-Offs · **60% Executable Coding Labs**.
* **Pedagogical Contract:** TypeScript-first (Python only where data sandboxes/evals require it), vendor-neutral parity across Google, OpenAI, Anthropic, and open-weight models, grounded strictly in late-2026 standards (see [STACK-LOCK.md](../STACK-LOCK.md)).

---

## 2. Three-Phase Progression Sequence

The program intentionally breaks linear 1→8 numbering so developers master **grounded retrieval (Module 3)** *before* designing **agent workflows (Module 2)**.

```mermaid
flowchart TD
    subgraph P1["Phase 1: Core Foundations (48 hrs)"]
        M1["1. Module 01: AI Fundamentals & Context Engineering (16h)"]
        M3["2. Module 03: AI Research & Knowledge Management (16h)"]
        M2["3. Module 02: AI Planning & Workflow Design (16h)"]
        M1 --> M3 --> M2
    end

    subgraph P2["Phase 2: Applied Modular Tracks (42 hrs — Any Order)"]
        M4["4. Module 04: Docs-as-Code & Communication (12h)"]
        M6["5. Module 06: Data Analysis & Text-to-SQL (16h)"]
        M5["6. Module 05: Design-to-Code & Media Provenance (14h)"]
    end

    subgraph P3["Phase 3: Full-Stack Production Capstone (42 hrs)"]
        M7["7. Module 07: Full-Stack AI App Building — Build (22h)"]
        M8["8. Module 08: Deployment, Evals & Security — Ship (20h)"]
        M7 --> M8
    end

    M2 --> M4
    M2 --> M6
    M2 --> M5
    M4 --> M7
    M6 --> M7
    M5 --> M7
```

* **Why M3 precedes M2:** Building agents before mastering retrieval, citation verification, and scoped MCP connectors produces brittle agents that plan over hallucinations.
* **Why Phase 2 is modular:** Modules 4, 6, and 5 depend only on Phase 1 and are mutually independent—frontend engineers may start with M5, backend/data engineers with M6, and docs/DevOps engineers with M4.
* **Why Phase 3 splits Build (M7) vs. Ship (M8):** Mirrors real software engineering lifecycles—build the full-stack agentic workspace first (M7), then harden, red-team, instrument, and deploy it (M8).

---

## 3. Global Deduplication & Canonical Ownership

| Cross-Cutting Theme | Canonical Owner | Boundary Rule |
| :--- | :--- | :--- |
| **Prompting, Token Economics & Caching** | [Module 01](01-ai-fundamentals.md) | Teach tokenization, context rot, prefix caching, and Zod constrained decoding once in M1. Downstream modules treat prompts as typed domain config (`AGENTS.md` in M2, tool docstrings in M7). |
| **Grounded Retrieval & Hybrid RAG** | [Module 03](03-ai-research-knowledge.md) | Teach PostgreSQL `pgvector` hybrid search, RRF, citation verification, and knowledge MCP consumption once in M3. M2, M4, and M7 consume it as a tool. |
| **Build vs. Ship Capstone Split** | [Module 07](07-ai-app-building.md) / [Module 08](08-ai-app-deployment.md) | M7 owns full-stack implementation (Next.js BFF, SSE streaming, Generative UI, `ToolLoopAgent`, stateless MCP servers). M8 owns production ops (Promptfoo CI, OWASP red teaming, AI Gateways, OTel/Langfuse, hosting, EU AI Act). |
| **Security, Governance & Legal** | Layered (`M1 → M3/M4/M5/M6 → M8`) | M1: prompt injection basics & API privacy; M3: `FORCE RLS` & OWASP `LLM09`; M4: docs supply chain & Art. 50(4); M5: C2PA/SynthID & USCO Part 2; M6: AST SQL & CWE-1236; M8: full OWASP 2026 red teaming & Art. 50 compliance. |

---

## 4. Prerequisites Matrix

| Module | Required Prior Modules | Technical & Account Requirements |
| :--- | :--- | :--- |
| **[Module 01](01-ai-fundamentals.md)** | None | TypeScript/JS, REST APIs, JSON, Git; Node.js 22+; API keys for ≥2 frontier providers (Google AI Studio, OpenAI, or Anthropic). |
| **[Module 03](03-ai-research-knowledge.md)** | Module 01 | Intermediate PostgreSQL/SQL; local PostgreSQL 17+ with `pgvector` 0.8.4+; Notion & Obsidian accounts; optional local Ollama. |
| **[Module 02](02-ai-planning-workflow.md)** | Modules 01, 03 | Git branching & PR fluency; **Docker** (for self-hosted n8n Queue Mode); Claude Code, Cursor, or Antigravity CLI. |
| **[Module 04](04-ai-writing-communication.md)** | Module 01 | Markdown, GitHub PRs & GitHub Actions; Vale CLI; documentation repo. |
| **[Module 06](06-ai-data-analysis.md)** | Modules 01, 03 | React/TypeScript, Web Workers basics, relational SQL; WebAssembly/OPFS browser; read-only PostgreSQL replica/instance. |
| **[Module 05](05-ai-content-creation.md)** | Modules 01, 02 | CSS/Tailwind, React components, Playwright basics, Figma Dev Mode / MCP access; multimodal API keys. |
| **[Module 07](07-ai-app-building.md)** | Modules 01, 02, 03, 05, 06 | Advanced React/Next.js App Router, Node.js 22+ ESM, PostgreSQL, Vercel AI SDK v7, `@modelcontextprotocol/sdk`. |
| **[Module 08](08-ai-app-deployment.md)** | Module 07 | Working M7 full-stack app; GitHub Actions; Langfuse account; Vercel or Cloudflare AI Gateway account. |

---

## 5. Portfolio Milestones & Evaluation Gates

| Milestone | Module(s) | Portfolio Deliverable | Evaluation Gate Passing Standard |
| :--- | :---: | :--- | :--- |
| **Milestone 1** | M1 | `prompt-bench` Multi-Provider TypeScript CLI | **Gate 1 (M1+M3):** 100% Zod schema parsing (zero regex JSON extraction); >80% cache hit recovery; verified HNSW index scan via `EXPLAIN ANALYZE`; clean out-of-corpus abstention. |
| **Milestone 2** | M3 | Technical Docs Hybrid Search & Citation Engine (`pgvector` `halfvec` + `tsvector` RRF) | *(Evaluated in Gate 1 above)* |
| **Milestone 3** | M2 | Spec-to-PR Developer Workflow Harness (`AGENTS.md`, `SKILL.md`, n8n/HITL) | **Gate 2 (M2):** `AGENTS.md` <200 lines; `SKILL.md` passes `skills-ref`; all external mutations pause for human approval. |
| **Milestone 4A–C** | M4, M6, M5 | **4A:** AI-Ready Docs Portal (Vale CI) · **4B:** Privacy-First DuckDB-Wasm/PG Data Studio · **4C:** On-Brand Multimodal Media Studio | **Gate 3 (M4+M5+M6):** Vale CI passes; AST SQL blocks DDL/DML; DuckDB runs in Web Worker with `opfs://`; C2PA manifests & EU AI Act Art. 50 labels verified. |
| **Milestone 5** | M7 | Full-Stack Multi-Tool AI Developer Workspace (Generative UI, `ToolLoopAgent`, Stateless MCP `2026-07-28`) | **Gate 4 (M7):** SSE streaming with `UIMessage`/`ModelMessage` separation; stateless MCP `2026-07-28` compliance; server-side secret isolation; M3/M5/M6 tools integrated. |
| **Milestone 6** | M8 | Hardened Production Deployment & Compliance Runbook | **Gate 5 (M8):** ≥25 Promptfoo CI evals passing; 0% OWASP BOLA/RBAC red-team bypass; OTel traces live in Langfuse; AI Gateway failover & Art. 50 first-interaction banner active. |
