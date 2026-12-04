# AI Learning Hub — Progress Tracker

Track completed lessons, practical drills, portfolio milestones, and evaluation gates here. Update status as `[x]` only after passing the AI Tutor's understanding check and exercise review (per `AGENTS.md`).

---

## Program Summary

| Phase | Module | Sequence | Est. Hours | Status | Gate / Milestone |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Phase 1** | [Module 01: AI Fundamentals & Context Engineering](curriculum/01-ai-fundamentals.md) | 1 of 8 | 16 hrs | Not Started | Milestone 1 / Gate 1 |
| **Phase 1** | [Module 03: AI Research & Knowledge Management](curriculum/03-ai-research-knowledge.md) | 2 of 8 | 16 hrs | Not Started | Milestone 2 / Gate 1 |
| **Phase 1** | [Module 02: AI Planning & Workflow Design](curriculum/02-ai-planning-workflow.md) | 3 of 8 | 16 hrs | Not Started | Milestone 3 / Gate 2 |
| **Phase 2** | [Module 04: AI Writing & Communication](curriculum/04-ai-writing-communication.md) | 4 of 8 | 12 hrs | Not Started | Milestone 4A / Gate 3 |
| **Phase 2** | [Module 06: AI Data Analysis](curriculum/06-ai-data-analysis.md) | 5 of 8 | 16 hrs | Not Started | Milestone 4B / Gate 3 |
| **Phase 2** | [Module 05: AI Content Creation](curriculum/05-ai-content-creation.md) | 6 of 8 | 14 hrs | Not Started | Milestone 4C / Gate 3 |
| **Phase 3** | [Module 07: AI Application Building](curriculum/07-ai-app-building.md) | 7 of 8 | 22 hrs | Not Started | Milestone 5 / Gate 4 |
| **Phase 3** | [Module 08: AI Application Deployment](curriculum/08-ai-app-deployment.md) | 8 of 8 | 20 hrs | Not Started | Milestone 6 / Gate 5 |
| **Total** | **8 Modules (45 Lessons)** | — | **132 hrs** | **0 / 45** | **0 / 6 Milestones** |

---

## Phase 1: Core Foundations (48 Hours)

### 1. Module 01 — AI Fundamentals & Context Engineering (16 hrs)
- [ ] **Lesson 1.1** (2.0 hrs): Prefill, Decode, Tokens, KV Cache & Context Rot
- [ ] **Lesson 1.2** (2.5 hrs): Modern API Primitives (`@google/genai`, `openai` v7, `@anthropic-ai/sdk`, Vercel AI SDK v7 intro)
- [ ] **Lesson 1.3** (2.5 hrs): Steering Reasoning Models & Stateless Thought Signatures
- [ ] **Lesson 1.4** (3.0 hrs): Type-Safe Structured Outputs with Zod & JSON Schema
- [ ] **Lesson 1.5** (3.0 hrs): Prefix Architecture & Prompt Caching Optimization
- [ ] **Lesson 1.6** (3.0 hrs): Prompts-as-Code, Model Pinning, Privacy & Data Governance
- [ ] **Milestone 1:** `prompt-bench` Multi-Provider TypeScript Benchmark CLI

### 2. Module 03 — AI Research & Knowledge Management (16 hrs)
- [ ] **Lesson 3.1** (2.5 hrs): Autonomous 5-Stage Deep Research & Programmatic APIs
- [ ] **Lesson 3.2** (2.5 hrs): Workspace Knowledge Hubs (Gemini Notebook & Notion 3.8 MCP)
- [ ] **Lesson 3.3** (2.0 hrs): Local-First Knowledge Vaults (Obsidian MCP & Ollama Embeddings)
- [ ] **Lesson 3.4** (2.5 hrs): Retrieval Selection (Agentic Search vs. Long-Context Caching vs. Vector RAG)
- [ ] **Lesson 3.5** (4.0 hrs): PostgreSQL `pgvector` 0.8.4+ (`halfvec` HNSW, `tsvector` GIN & SQL RRF)
- [ ] **Lesson 3.6** (2.5 hrs): `EXPLAIN` Forensics, `FORCE RLS`, OWASP `LLM09` & Groundedness Verification
- [ ] **Milestone 2:** Technical Docs Hybrid Search & Citation Engine
- [ ] **Evaluation Gate 1 (M1 + M3):** 100% Zod parsing; verified HNSW index scan via `EXPLAIN ANALYZE`; clean out-of-corpus abstention

### 3. Module 02 — AI Planning & Workflow Design (16 hrs)
- [ ] **Lesson 2.1** (2.5 hrs): Deterministic Workflows vs. Autonomous Loops (Anthropic's 5 Patterns)
- [ ] **Lesson 2.2** (2.5 hrs): Repository Context Engineering (`AGENTS.md`, `CLAUDE.md`, Cursor Rules)
- [ ] **Lesson 2.3** (3.0 hrs): Portable Agent Skills (`SKILL.md`, `skills-ref`, 60/40 Trigger Tuning)
- [ ] **Lesson 2.4** (3.0 hrs): Long-Running Coding Harnesses (`feature_list.json`, `init.sh`, Playwright MCP)
- [ ] **Lesson 2.5** (2.5 hrs): Visual SaaS Plumbing (n8n Queue Mode, Zapier MCP, Workspace Studio)
- [ ] **Lesson 2.6** (2.5 hrs): Hybrid Glue Automation + Stateful TypeScript Agents
- [ ] **Milestone 3:** Spec-to-PR Developer Workflow Harness
- [ ] **Evaluation Gate 2 (M2):** `AGENTS.md` <200 lines; `SKILL.md` passes `skills-ref`; external mutations require HITL approval

---

## Phase 2: Applied Modular Tracks (42 Hours — Flexible Order)

### 4. Module 04 — AI Writing & Communication (12 hrs)
- [ ] **Lesson 4.1** (2.5 hrs): Docs-as-Code, Diátaxis Quadrants, MADR 4.0 & Accessible Mermaid CI
- [ ] **Lesson 4.2** (2.5 hrs): Dual-Audience Portals (`/llms.txt` v2, `.md` Mirrors, Docs MCP & Security Reality)
- [ ] **Lesson 4.3** (2.5 hrs): Deterministic Prose Linting with Vale CLI & CI Gates
- [ ] **Lesson 4.4** (2.0 hrs): Engineering Synthesis (Diff-to-Changelog, Notion Notetaker, Gemini Meet)
- [ ] **Lesson 4.5** (2.5 hrs): 4-Pass AI Docs PR Verification & EU AI Act Art. 50(4) Editorial Control
- [ ] **Milestone 4A:** AI-Ready Technical Documentation Portal with Vale CI

### 5. Module 06 — AI Data Analysis (16 hrs)
- [ ] **Lesson 6.1** (3.0 hrs): Sandboxed Server-Side Code Execution (Gemini, Claude, OpenAI, MicroVMs)
- [ ] **Lesson 6.2** (3.5 hrs): Browser-Native SQL with DuckDB-Wasm 2.0, Arrow & Persistent `opfs://`
- [ ] **Lesson 6.3** (2.5 hrs): Securing Client-Side & Embedded DuckDB + OWASP CWE-1236 CSV Hardening
- [ ] **Lesson 6.4** (3.0 hrs): Text-to-SQL Accuracy Cliff (Spider 2.0 / CIDR Audit) & 4-Stage Pipeline
- [ ] **Lesson 6.5** (4.0 hrs): 7-Layer Zero-Trust Warehouse Guardrails, AST Validation & DuckDB-Postgres Bridge
- [ ] **Milestone 4B:** Privacy-First Browser & Warehouse Data Studio

### 6. Module 05 — AI Content Creation (14 hrs)
- [ ] **Lesson 5.1** (3.0 hrs): Figma Remote vs. Desktop MCP, Code Connect v2 & `DESIGN.md`
- [ ] **Lesson 5.2** (2.5 hrs): Bidirectional Design Engineering & 4-Criterion Anti-Slop Visual QA
- [ ] **Lesson 5.3** (3.0 hrs): Programmatic Image & Vector APIs (`gpt-image-2.6`, Nano Banana Pro, Recraft SVG)
- [ ] **Lesson 5.4** (2.5 hrs): Video, Audio & Template Pipelines (`veo-3.1`, Omni 1.2 Flash, Gemini TTS, ElevenLabs)
- [ ] **Lesson 5.5** (3.0 hrs): Dual Provenance (C2PA v2.5 + SynthID), CDN Rules, USCO Part 2 & EU AI Act Art. 50
- [ ] **Milestone 4C:** On-Brand Multimodal Design Studio
- [ ] **Evaluation Gate 3 (M4 + M5 + M6):** Vale CI passes; SQL AST blocks DDL/DML; DuckDB runs in Web Worker with OPFS; C2PA & Art. 50 badges verified

---

## Phase 3: Full-Stack Engineering & Production Capstone (42 Hours)

### 7. Module 07 — AI Application Building (22 hrs)
- [ ] **Lesson 7.1** (3.0 hrs): Four-Zone BFF Architecture, Secret Isolation & Provider SDKs vs. Vercel AI SDK v7
- [ ] **Lesson 7.2** (4.0 hrs): SSE Streaming, Canonical `UIMessage` Persistence & Generative UI Cards
- [ ] **Lesson 7.3** (4.0 hrs): Reusable `ToolLoopAgent` & Poka-Yoke ACI Tool Engineering
- [ ] **Lesson 7.4** (3.5 hrs): Centralized `toolApproval` HITL Gates, HMAC Signing & Durable `WorkflowAgent`
- [ ] **Lesson 7.5** (4.5 hrs): Building a Stateless MCP Server (`2026-07-28` Spec, SEP-2567, RFC 9207/CIMD)
- [ ] **Lesson 7.6** (3.0 hrs): Multimodal Files API Routing & Ephemeral-Token WebRTC Realtime Voice
- [ ] **Milestone 5:** Full-Stack Multi-Tool AI Developer Workspace
- [ ] **Evaluation Gate 4 (M7):** SSE streaming with `UIMessage`/`ModelMessage` separation; stateless MCP `2026-07-28` compliance; M3 RAG + M5 tokens/C2PA + M6 SQL integrated

### 8. Module 08 — AI Application Deployment (20 hrs)
- [ ] **Lesson 8.1** (3.5 hrs): Evaluation Engineering ($\text{pass}@k$ vs. $\text{pass}^k$) & Promptfoo CI Merge Gates
- [ ] **Lesson 8.2** (4.0 hrs): OWASP 2026 (`LLM01–LLM10`, `ASI01–ASI10`) Threat Modeling & Trajectory Red Teaming
- [ ] **Lesson 8.3** (3.5 hrs): AI Gateways (Vercel / Cloudflare), Pre-Stream Failovers, Caching & FinOps Caps
- [ ] **Lesson 8.4** (3.5 hrs): OpenTelemetry GenAI Semantic Conventions, `weaver` & Langfuse Observability
- [ ] **Lesson 8.5** (3.0 hrs): Modern AI Compute (Vercel Fluid Compute, Cloudflare `AIChatAgent`, Self-Hosted vLLM)
- [ ] **Lesson 8.6** (2.5 hrs): EU AI Act Article 50 Launch Compliance, Snapshot Pinning & Audit Runbooks
- [ ] **Milestone 6:** Hardened Production Deployment & Compliance Runbook
- [ ] **Evaluation Gate 5 (M8):** >=25 Promptfoo CI evals passing; 0% BOLA/RBAC red-team bypass; OTel traces live in Langfuse; Gateway failover & Art. 50 first-interaction banner active
