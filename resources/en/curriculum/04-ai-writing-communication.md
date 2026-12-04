# Module 04: AI Writing & Communication

| Field | Specification |
| :--- | :--- |
| **Sequence & Phase** | Position **4 of 8** — Phase 2: Applied Modular Track A *(independent of M5 & M6)* |
| **Estimated Duration** | **12.0 hours** (5 lessons: 15% mental models / 25% trade-offs / 60% coding labs) |
| **Prerequisites** | **Module 01** (Structured Outputs, Context Engineering), Markdown, Git PRs, GitHub Actions, Node.js 22+, Vale CLI |
| **Canonical Stack** | Git Docs-as-Code, Diátaxis, MADR 4.0, `@mermaid-js/mermaid-cli` (`mmdc`), VitePress / Starlight / Mintlify (`/llms.txt` v2 + `.md` mirrors), Vale CLI (`vale-action`), Notion Notetaker / Gemini in Meet (`STACK-LOCK.md`) |

---

## 1. Purpose & Strict Scope Boundaries
Module 04 trains web engineers to author, lint, publish, and audit version-controlled **Docs-as-Code** artifacts built for a **dual audience**: human engineering teammates and AI coding agents. It replaces ad-hoc chat drafting with Diátaxis structure, deterministic prose linting (Vale), realistic `/llms.txt` + `.md` surfaces, meeting-to-ADR synthesis, and legally accountable PR verification.

* **In Scope:** Docs-as-Code & Diátaxis 4 quadrants, MADR 4.0 decision records, WCAG 2.2 AA Mermaid diagrams compiled in CI, dual-audience portals (`/llms.txt` v2, `.md` mirrors, Docs MCP), deterministic Vale prose linting, diff-to-changelog & meeting synthesis (Notion Notetaker, Gemini in Meet), 4-pass AI docs PR auditing, and EU AI Act Article 50(4) editorial control.
* **Deferred Elsewhere:** Base prompt engineering & caching (**Module 01**); multi-agent loops (**Module 02**); PostgreSQL hybrid RAG & knowledge MCP servers (**Module 03**); visual/audio/video media generation (**Module 05**); global OWASP red teaming & consumer Art. 50(1)/(5) banners (**Module 08**). *(Note: Diátaxis/Vale discipline may optionally lint `AGENTS.md`/`SKILL.md` files authored in M2, without creating a backward prerequisite.)*

---

## 2. Lesson Breakdown & Core Concepts

| Lesson | Hrs | Essential Core Topics |
| :--- | :---: | :--- |
| **4.1 Docs-as-Code, Diátaxis, MADR & Mermaid** | 2.5 | Diátaxis 4 quadrants (**Tutorials**, **How-To Guides**, **Reference**, **Explanation**) eliminating mode-mixing; dependency-ordered AI drafting (**Reference → Explanation → How-To → Tutorials**); **MADR 4.0** (`docs/decisions/NNNN-*.md`); `@mermaid-js/mermaid-cli` (`mmdc`, replacing deprecated `mermaid.cli`) compiling SVG in CI with WCAG 2.2 AA contrast + `accTitle`/`accDescr`. |
| **4.2 Dual-Audience Documentation Portals** | 2.5 | `/llms.txt` v2 spec (Aug 2026: curated link-only index, no bloated inline bodies), per-page `.md` mirrors, Live Docs MCP endpoints (`list_pages`, `read_page`, `search_docs`); static framework plugin status (VitePress active; Docusaurus plugin stalled; Starlight needs manual mapping; Fumadocs v16.15.11; Zensical replacing MkDocs Material); empirical bot traffic vs. SEO hype. |
| **4.3 Deterministic Prose Linting with Vale** | 2.5 | Offline Go binary (zero telemetry); `.vale.ini`, `vale sync`, Vocabularies (`accept.txt`/`reject.txt` separating internal vs. partner terms), style packages (Google, Microsoft, RedHat, `vale-ai-tells`); rule types (`existence`, `substitution`, `occurrence`, `repetition`, `consistency`); IDE LSP, GitHub Actions (`vale-action`), and post-edit agent hooks. |
| **4.4 Engineering Synthesis & Communication** | 2.0 | Automated Git diff-to-changelog & release notes (structured output pipelines); **Notion Notetaker** (Dec 1, 2026 desktop v4.7.0+ bot-free system audio, Zoom/Meet speaker labels, 10 hr/day cap, no offline mode) vs. **Gemini in Meet** (Dec 2, 2026 active-capture badges, Drive Docs output); verbal recording consent & secret scrubbing; voice/Canvas architectural pushback rehearsal. |
| **4.5 Auditing AI Docs PRs & EU AI Act Art. 50(4)** | 2.5 | **4-Pass AI Verification Playbook** (1. Grounding → 2. CLI Flag/Version Drift Sweep → 3. Snippet Compilation & 4-Criterion Evidence-Link Audit: *Validity, Entailment, Completeness, Placement* → 4. Human Editorial Sign-Off); PR checklist templates satisfying EU AI Act Art. 50(4). |

---

## 3. Key Architecture, Engineering Rules & Pitfalls

```text
[Plain-Text Git Repo: Diátaxis + MADR 4.0 + Mermaid]
                       │
                       ▼  (Deterministic CI Gates: Vale CLI + markdownlint + mmdc)
        ┌──────────────┴──────────────┐
        ▼                             ▼
[Human Surface: HTML Portal]   [Machine Surface: /llms.txt v2 + .md Mirrors + Docs MCP]
                                      │
                                      ▼  (Consumed by Coding Agents → Drafts Docs PR)
                       [4-Pass Human Verification & Art. 50(4) Editorial Sign-Off]
```

* **Trap 1 — `/llms.txt` Does NOT Boost SEO or AI Search:** Ahrefs (May 2026, 137,210 domains) found **97% of `/llms.txt` files receive zero requests**; SE Ranking (Oct 2026, ~300,000 domains) found **0% citation correlation**; Google Search Central confirmed AI Overviews/AI Mode do **not** use `/llms.txt`. Publish it strictly for **developer coding agents and direct RAG**, not SEO.
* **Trap 2 — `/llms-full.txt` Causes Context Rot:** Concatenating large documentation sites into one monolithic `/llms-full.txt` overflows attention budgets. Keep `/llms.txt` a lean link-only index pointing to per-page `.md` mirrors.
* **Trap 3 — Vale CI Exit-Code Misconception:** `MinAlertLevel` only controls console display; **only `error`-level alerts exit with code 1** to fail CI (`suggestion` and `warning` do not block merges). Also, Vale is a style/terminology linter—not a grammar engine or auto-rewriter.
* **Trap 4 — Build Plugins Cannot Detect Factual Drift:** `/llms.txt` generators faithfully serialize stale Markdown; they cannot tell if a CLI flag or API version changed in code.
* **Trap 5 — Bot Announcements ≠ Legal Recording Consent:** Automated meeting-bot notices do not satisfy all-party consent laws; obtain explicit verbal consent and scrub secrets before ingesting transcripts into shared MCP hubs.

---

## 4. Tooling & Trade-Offs Comparison

| Tool / Framework | Role | Key Limitation / Late-2026 Status |
| :--- | :--- | :--- |
| **VitePress (`vitepress-plugin-llms`) / Mintlify** | Dual-audience docs portal (`/llms.txt`, `.md` mirrors, MCP) | VitePress active OSS; Mintlify hosted (5,000 free AI credits/mo for OSS). Avoid stalled `docusaurus-plugin-llms` (July 2025). |
| **Vale CLI (`vale-action`)** | Deterministic offline prose linting in IDE & CI | Requires explicit `error` severity to fail CI; tree-sitter comment scopes & Views require verifying syntax on `docs.vale.sh`. |
| **Notion Notetaker vs. Gemini in Meet** | Speaker-labeled engineering meeting synthesis | Notion desktop v4.7.0+ captures locally without a call bot (Business \$20/mo annual, ≥300 chars, no offline); Gemini writes separate per-meeting Google Docs (fragments cross-meeting search unless imported into Gemini Notebook). |

---

## 5. Security, Governance & Dated Caveats
* **Supply-Chain "Slopsquatting" (`OWASP LLM04`):** Cloud Security Alliance (Aug–Sept 2026, 6,214 enterprise domains) found **~1.5% of `/llms.txt` files referenced unregistered packages/domains** that coding agents automatically installed when attackers claimed them. Run CI dependency-registry checks on all docs.
* **Documentation Prompt Injection (`OWASP LLM01`):** Attackers hide payloads in HTML comments (`<!-- ... -->`) or YAML inside public docs. Protect `/llms.txt` and Markdown with branch protection and ban instruction-shaped text.
* **EU AI Act Article 50(4) Editorial Control:** Effective **August 2, 2026** (pre-existing marking grace ended **December 2, 2026**; Article 99 fines up to €15M / 3% turnover). Lightly polishing AI text does **not** exempt public-interest text from AI labeling—only demonstrable human editorial review and formal legal editorial responsibility does.

---

## 6. Practical Drills & Portfolio Mini-Project
* **Drills:** (1) Refactor mixed prose into the 4 Diátaxis quadrants; (2) Author custom `.vale.ini` YAML rules flagging deprecated terms and AI-tells; (3) Configure `mmdc` + `vale-action` in GitHub Actions; (4) Audit an AI-drafted docs PR using the 4-pass checklist.
* **Milestone 4A (AI-Ready Technical Documentation Portal):** VitePress or Starlight portal with strict Diátaxis separation, WCAG 2.2 AA Mermaid diagrams compiled via `mmdc` in CI, auto-generated `/llms.txt` v2 + `.md` mirrors, Vale CI PR gating, and a 4-pass PR template.
* **Rubric (Gate 3):** *Pass:* Clean Diátaxis quadrants, `/llms.txt` + `.md` mirrors, passing Vale CI. *Production-Ready:* Custom vocabularies, CI package-existence check against slopsquatting, WCAG 2.2 AA diagrams, and auditable Art. 50(4) PR sign-off.

---

## 7. Open Research Gaps
* **Vale Tree-Sitter & Views Syntax:** Exact `.vale.ini` directives for TypeScript comment AST linting and OpenAPI/commit Views must be retrieved directly from `docs.vale.sh`.
* **Coding-Agent Post-Edit Hook Schemas:** Exact JSON lifecycle hook schemas for Claude Code / Codex CLI triggering Vale were absent from reviewed sources.
* **Primary Legal & Checklist Texts:** Full operative text of EC Guidelines `C(2026) 5054 final` and Ekline's restricted Nov 25, 2026 4-pass post were summarized via secondary extracts.
* **Unverified Benchmark & Missing Standards:** Ekline's 85% vs. 78% `/llms.txt` agent lift was self-graded without model/date controls; no single open-source Markdown RFC template standard exists (adopt Rust/React RFC style); HTTP `Accept: text/markdown` content negotiation config needs framework-specific setup.

---

## 8. Curated Primary References
* Information Architecture & Diagrams: [Diátaxis Framework](https://diataxis.fr/start-here/) · [MADR 4.0 Specification](https://adr.github.io/madr/) · [`@mermaid-js/mermaid-cli`](https://github.com/mermaid-js/mermaid-cli) · [Mermaid WCAG 2.2 AA Guide](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/ACCESSIBILITY.md)
* Portals, Telemetry & Security: [Ahrefs 137K `/llms.txt` Study](https://ahrefs.com/blog/llmstxt-study/) · [SE Ranking 300K Domain Study](https://seranking.com/blog/llms-txt/) · [CSA `/llms.txt` Slopsquatting Note](https://labs.cloudsecurityalliance.org/research/csa-research-note-llms-txt-trust-model-supply-chain-risk-202/) · [Ekline Docs Plugin Audit](https://ekline.io/blog/llms-txt-plugins-for-every-docs-framework)
* Linting, Meetings & Law: [Vale Official Docs](https://docs.vale.sh/) · [Elastic Vale Vocabularies](https://www.elastic.co/docs/contribute-docs/vale-linter) · [Notion Notetaker Release (Dec 2026)](https://www.notion.com/releases/2026-12-01) · [EU AI Act Transparency Guidelines](https://www.regulation-ai.eu/en/transparency-obligations/guidelines/)
