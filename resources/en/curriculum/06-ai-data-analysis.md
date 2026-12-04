# Module 06: AI Data Analysis

| Field | Specification |
| :--- | :--- |
| **Sequence & Phase** | Position **5 of 8** — Phase 2: Applied Modular Track B *(independent of M4 & M5)* |
| **Estimated Duration** | **16.0 hours** (5 lessons: 15% mental models / 25% trade-offs / 60% coding labs) |
| **Prerequisites** | **Module 01** (Zod Structured Outputs, Thinking Budgets), **Module 03** (PostgreSQL/SQL), React/TypeScript, Web Workers basics, read-only PostgreSQL instance |
| **Canonical Stack** | Gemini / Claude (`code_execution_20260521`) / OpenAI Code Interpreter, **DuckDB-Wasm 2.0** (`@duckdb/duckdb-wasm` pinned `1.32.0` or `>=1.33.1-dev64.0`), `opfs://`, Apache Arrow, PostgreSQL 15+ (`security_invoker = true`, `FORCE RLS`), `json_serialize_sql` / `libpg-query`, Recharts 3.x / Apache ECharts (`STACK-LOCK.md`) |

---

## 1. Purpose & Strict Scope Boundaries
Module 06 replaces error-prone spreadsheet prompting with **deterministic server-side code sandboxes**, **privacy-first in-browser columnar SQL (DuckDB-Wasm 2.0 + OPFS)**, and **zero-trust governed Text-to-SQL pipelines** protected by curated views, Row-Level Security, and authoritative Abstract Syntax Tree (AST) validation.

* **In Scope:** Mandatory Python code execution directives, Gemini/Claude/OpenAI execution containers (+ E2B/Modal microVMs), DuckDB-Wasm 2.0 in Web Workers with `opfs://` persistence & Apache Arrow, embedded DuckDB security lockdown, OWASP CWE-1236 CSV formula-injection defense, Spider 2.0 / CIDR 2026 benchmark realities, 4-stage Text-to-SQL + 7-layer zero-trust warehouse guardrails, DuckDB-to-PostgreSQL `ATTACH` bridge, and Zod-validated declarative React charts.
* **Deferred Elsewhere:** Unstructured document RAG & `pgvector` indexing (**Module 03**); multi-tool `ToolLoopAgent`, Generative UI streaming, `toolApproval` HITL & MCP servers (**Module 07**); CI Promptfoo suites, AI Gateways & full OWASP agent red teaming (**Module 08**). *(Note: Module 6 has **no prerequisite on Module 5**; C2PA metadata on Claude sandbox files is only a cross-reference.)*

---

## 2. Lesson Breakdown & Core Concepts

| Lesson | Hrs | Essential Core Topics *(+ Optional Advanced)* |
| :--- | :---: | :--- |
| **6.1 Sandboxed Server-Side Code Execution** | 3.0 | Probabilistic token estimation (~65% mental arithmetic accuracy) vs. 100% deterministic Python execution; forcing execution via **System Instructions** (`tool_choice: "required"`); Gemini Code Execution (Python-only, 30s timeout, 5 retries, 37 libs, Visual Crop-and-Zoom, \$0 extra sandbox fee), Claude `code_execution_20260521` (Linux 1 vCPU/5 GiB, Bash + persistent REPL via `container.id`, 90s/cell, 30d retention = **no ZDR**), OpenAI Code Interpreter (1–64 GB immutable RAM tiers, 20m idle expiry, supports ZDR). *(Optional: E2B Firecracker, Modal gVisor/GPU, Vercel Sandbox.)* |
| **6.2 Browser-Native SQL (DuckDB-Wasm 2.0 & OPFS)** | 3.5 | Vectorized C++ columnar engine in WebAssembly (2,048-value vectors, 70%–90% native speed); modernized `base` (universal) & `threads` (SIMD + `COOP`/`COEP`) bundles retiring legacy `mvp`/`eh`/`coi`; Web Worker isolation; lazy byte-range streaming via `BROWSER_FILEREADER`; ZSTD Parquet (6.8× smaller, 22×–60× faster than CSV on 11.2M rows); Apache Arrow `conn.send()`; `opfs://` persistence with explicit `CHECKPOINT` / `checkpoint_threshold = '0KB'`. *(Optional: Pyodide + Arrow bridge.)* |
| **6.3 Securing Client & Embedded DuckDB** | 2.5 | 32-bit Wasm linear memory ceiling (4 GB theoretical / ~2 GB practical, never shrinks without worker termination); browser DevTools rule (client SQL is **never** an access-control boundary); embedded DuckDB host-OS lockdown order (`autoload_known_extensions=false` → `allow_community_extensions=false` → `enable_external_access=false` → memory/thread bounds → `SET lock_configuration = true`); **OWASP CWE-1236** CSV formula-injection neutralization; safe Zod declarative charting (Recharts / ECharts). |
| **6.4 Text-to-SQL Accuracy Cliff & Semantic Context** | 3.0 | **Spider 2.0** cliff (unassisted `o1-preview` drops 91.2% → 21.3%, `GPT-4o` 86.6% → 10.1%; late-2026 agentic scaffolds recover to 76.2%–96.7%); **CIDR Jan 2026 audit** proving 52.8% of BIRD Mini-Dev and 62.8%–66.1% of Spider 2.0-Snow labels are defective → evaluate on internal golden-SQL sets; 4 enterprise failure modes (ambiguous columns, join/grain fan-out, undocumented metrics, fiscal calendars); **4-Stage Pipeline**. *(Optional: dbt MetricFlow, Cube, Snowflake Semantic Views.)* |
| **6.5 Zero-Trust Guardrails, AST Validation & PG Bridge** | 4.0 | **7-Layer Zero-Trust Warehouse Architecture**: (1) read-only replica, (2) least-privilege `ai_analyst` role on curated views, (3) PG 15+ `WITH (security_invoker = true)` + `FORCE ROW LEVEL SECURITY` + transaction-scoped `SET LOCAL app.tenant_id = $1`, (4) authoritative **AST validation** (`json_serialize_sql` for DuckDB; `libpg-query` / `pgsql-ast-parser` for PG — never regex!), (5) role `statement_timeout`, (6) indirect prompt-injection defense on text columns, (7) immutable audit logs; DuckDB 2.0 `ATTACH '' AS pg_reporting (TYPE postgres, READ_ONLY)` & `CONNECT` pushdown. |

---

## 3. Key Architecture, Engineering Rules & Pitfalls

```text
[Untrusted Natural-Language Question]
   ──► Stage 1: Schema Linking & Pruning (narrow to relevant curated views)
   ──► Stage 2: Governed SQL Generation (curated views + business glossary + Golden-SQL)
   ──► Stage 3: Pre-Execution AST Gate (single SELECT, view allowlist; ≤2 bounded repair retries)
   ──► Execute: Mode A (Browser DuckDB-Wasm Worker + OPFS — zero raw rows sent to server)
            OR  Mode B (PG 15+ Read Replica: ai_analyst, security_invoker views, SET LOCAL RLS, 5s timeout)
   ──► Stage 4: Output Transparency (show SQL + views, Zod JSON → Recharts/ECharts, CWE-1236 CSV export)
```

* **Trap 1 — Pandas OOM in 1 GB Containers:** Loading a dense ~50 MB CSV via `pandas.read_csv()` inflates RAM with Python string/object pointers and triggers Linux OOM kills in 512 MB–1 GB OpenAI containers; provision `memory_limit: "4g"` for CSVs >25–30 MB.
* **Trap 2 — DuckDB-Wasm OPFS Write-Loss Bug:** Avoid npm build `1.33.1-dev57.0` (path-canonicalization bug silently drops writes). Pin `1.32.0` or `>=1.33.1-dev64.0`, and run `CHECKPOINT` after bulk writes.
* **Trap 3 — Regex SQL Blocklists Fail Security Audits:** Regex caught only 80% of DDL/DML and 50% of path traversals (bypassed by SQL comments and nested CTEs). Native AST parsing (`json_serialize_sql` / `libpg-query`) blocked 100%.
* **Trap 4 — Session `SET app.tenant_id` Leaks Across Pooled Connections:** Always wrap PG queries in `BEGIN ... COMMIT` using `SET LOCAL app.tenant_id = $1` (calling `SET LOCAL` outside a transaction silently does nothing!) and avoid materialized views (they do not support RLS).
* **Trap 5 — Single-Quote CSV Escaping Breaks on Excel Re-Save:** OWASP CWE-1236 triggers on `=`, `+`, `-`, `@`, `\t`, `\r`, `\n`, and full-width Unicode (`＝`, `＋`, `－`, `＠`). Prefixing `'` can fail after Excel save/re-open; verify with automated save/re-open tests (e.g., `"\t=1+1"` where raw string mutation is acceptable).

---

## 4. Tooling & Trade-Offs Comparison

| Tool / Engine | Best Fit | Key Limitation / Caveat |
| :--- | :--- | :--- |
| **Gemini vs. Claude vs. OpenAI Sandboxes** | Visual Crop-and-Zoom & \$0 tool fee (Gemini 30s) · Persistent Bash/Python REPL (Claude 90s: 1,550 free hrs/mo, then \$0.05/hr) · Large RAM up to 64 GB + ZDR (OpenAI \$0.03–\$1.92/20m) | Gemini stateless per turn; Claude 30-day retention precludes ZDR; OpenAI 20m idle expiry · Third-party microVMs: E2B (\$0.1656/hr, 2 vCPU/4 GiB), Modal (~\$0.238/hr CPU, ~\$3.95/hr H100) |
| **DuckDB-Wasm 2.0 (Browser)** | Zero-upload private CSV/Parquet analytics (up to ~100–300 MB) | 32-bit Wasm ~2 GB heap cap; OPFS subject to browser eviction; self-host npm bundles (no official CDN SRI hashes) |
| **`libpg-query` vs. `json_serialize_sql`** | Authoritative PostgreSQL C-parser AST in Node.js (`libpg-query`) vs. native DuckDB PEG parser (`json_serialize_sql`) | Avoid generic multi-dialect parsers (`node-sql-parser`) for security gates due to dialect bypasses |
| **Recharts 3.x vs. Apache ECharts** | Standard React/shadcn JSX dashboards (<few thousand points) vs. 100K+ point Canvas/heatmaps | Never execute LLM-generated raw JSX/JS; validate declarative JSON specs with Zod |

---

## 5. Security, Governance & Dated Caveats
* **Never Trust Raw Client SQL or Raw DB Text (`OWASP LLM01` / `LLM10`):** Exclude free-text columns (ticket notes, vendor descriptions) from analytical views or delimit retrieved rows as untrusted data to block indirect prompt injection. Block `postgres_execute` when using DuckDB's Postgres extension.
* **No CDN SRI Hashes on DuckDB 2.0:** Official DuckDB 2.0 docs omit SRI digests—self-host verified npm bundles in Vite/Next.js rather than loading unverified CDN scripts.
* **Version Clarification:** "DuckDB-Wasm 2.0" refers to DuckDB 2.0's modernized `base`/`threads` Wasm distribution; its npm package semver (`@duckdb/duckdb-wasm`) tracks `1.32.0` / `1.33.1-dev64.0+`.

---

## 6. Practical Drills & Portfolio Mini-Project
* **Drills:** (1) Enforce deterministic Python calculation via System Instructions in Gemini/Claude; (2) Spin up DuckDB-Wasm 2.0 inside a Web Worker streaming Apache Arrow batches with `opfs://` + `CHECKPOINT` recovery; (3) Build a `libpg-query` AST validator blocking multi-statement/DDL injection; (4) Test `SET LOCAL` RLS isolation across pooled connections.
* **Milestone 4B (Privacy-First Browser & Warehouse Data Studio):** React/Next.js analytics app offering **Local Browser Mode** (uploads CSV/Parquet into DuckDB-Wasm + OPFS, sends *only* schemas/quantiles to the LLM) and **Connected Warehouse Mode** (queries PG 15+ read-only `security_invoker` views with AST validation, 5s timeout, SQL transparency drawer, Zod Recharts/ECharts output, and CWE-1236 CSV export).
* **Rubric (Gate 3):** *Pass:* AST validator blocks DDL/DML & multi-statement injection; SQL transparency shown; CWE-1236 export sanitized. *Production-Ready:* Web Worker + persistent `opfs://` with `CHECKPOINT`; `FORCE RLS` + `SET LOCAL` verified; declarative Zod charts.

---

## 7. Open Research Gaps
* **OpenAI Code Interpreter Timeout & Package List:** Official docs omit per-script wall-clock timeout (seconds) and full preinstalled `pip` manifest; container pricing (\$0.03–\$1.92 per 20m) comes from a March 31, 2026 community notice.
* **Claude Cumulative Tool Timeout:** Docs state 90s per REPL cell, but omit cumulative multi-step wall-clock limits before `execution_time_exceeded`.
* **Semantic Layers vs. Rich Prompt Context:** No independent, non-vendor peer-reviewed study yet proves dbt MetricFlow/Cube outperforms curated PG views + Markdown glossaries.
* **WebAssembly `memory64` & Execution-Guided Error Sanitization:** Cross-browser `memory64` remains pending; concrete error-redaction patterns for feeding PG errors back to LLMs without leaking hidden schema/row data need lab design.

---

## 8. Curated Primary References
* Sandboxes: [Gemini Code Execution](https://aistudio.google.com/docs/code-execution) · [Claude Code Execution Tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool) · [OpenAI Code Interpreter Guide](https://developers.openai.com/api/docs/guides/tools-code-interpreter) · [Vercel AI Sandbox Comparison](https://vercel.com/i/ai-sandbox-providers)
* DuckDB & Wasm: [DuckDB-Wasm 2.0 Instantiation](https://duckdb.org/docs/2.0/clients/wasm/instantiation) · [DuckDB-Wasm OPFS Persistence](https://duckdb.org/2026/09/18/opfs-wasm) · [DuckDB 2.0 Postgres Extension](https://duckdb.org/docs/2.0/core_extensions/postgres/overview) · [DuckDB `json_serialize_sql`](https://duckdb.org/docs/2.0/data/json/sql_to_and_from_json) · [Securing DuckDB](https://duckdb.org/docs/1.4/operations_manual/securing_duckdb/overview)
* Security, SQL & Benchmarks: [OWASP CSV Injection (CWE-1236)](https://wstg.owasp.org/latest/4-Web_Application_Security_Testing/07-Injection/21-CSV_Injection/) · [PostgreSQL RLS & `security_invoker`](https://supabase.com/docs/guides/database/postgres/row-level-security) · [sqllens SQL Parser Landscape](https://github.com/NiclasOlofsson/sqllens/blob/master/docs/sql-parser-landscape.md) · [KABAS AI Zero-Trust Text-to-SQL](https://kabas-ai.com/resources/blog/text-to-sql-production-databases) · [MotherDuck CSV vs. Parquet](https://motherduck.com/learn/csv-vs-parquet-benchmark/)
