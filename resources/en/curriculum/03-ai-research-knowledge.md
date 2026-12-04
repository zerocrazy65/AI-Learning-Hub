# Module 03: AI Research & Knowledge Management

| Field | Specification |
| :--- | :--- |
| **Sequence & Phase** | Position **2 of 8** — Phase 1: Core Foundations *(precedes Module 02)* |
| **Estimated Duration** | **16.0 hours** (6 lessons: 15% mental models / 25% trade-offs / 60% coding labs) |
| **Prerequisites** | **Module 01** (Context Engineering, Zod), intermediate SQL, local PostgreSQL 17+ with `pgvector` 0.8.4+, Notion & Obsidian accounts |
| **Canonical Stack** | PostgreSQL 17+ / `pgvector` 0.8.4+ (`halfvec` HNSW + `tsvector` GIN + RRF), `@google/genai`, `openai` v7.x Responses API, Notion 3.8 MCP (Streamable HTTP), Obsidian MCP (`stdio`), Ollama `/api/embed`, local Promptfoo (`STACK-LOCK.md`) |

---

## 1. Purpose & Strict Scope Boundaries
Module 03 establishes the **grounded retrieval and knowledge substrate** required before building autonomous agents in Module 02. It transitions developers from manual search summaries into asynchronous Deep Research APIs, governed cloud/local-first MCP knowledge hubs, retrieval architecture selection, and multi-tenant PostgreSQL hybrid RAG with strict citation verification.

* **In Scope:** Autonomous 5-stage Deep Research workflows, Gemini Notebook & Notion 3.8 MCP governance, local-first Obsidian MCP + Ollama embeddings, Agentic Search vs. Long-Context Caching vs. Hybrid RAG, PostgreSQL `pgvector` 0.8.4+ (`halfvec` + `tsvector` + RRF + reranking), `EXPLAIN (ANALYZE, BUFFERS)` forensics, `FORCE ROW LEVEL SECURITY`, OWASP `LLM01`/`LLM09`/`ASI06`, and grounding/abstention contracts.
* **Deferred Elsewhere:** Multi-agent workflow harnesses & `AGENTS.md` (**Module 02**); Docs-as-Code, Diátaxis & Vale (**Module 04**); Text-to-SQL & DuckDB-Wasm (**Module 06**); authoring stateless MCP servers from scratch (**Module 07**); CI-blocking Promptfoo gates & AI Gateways (**Module 08**).

---

## 2. Lesson Breakdown & Core Concepts

| Lesson | Hrs | Essential Core Topics |
| :--- | :---: | :--- |
| **3.1 Deep Research Agents & Programmatic APIs** | 2.5 | 5-stage autonomous loop (**Plan → Search/Browse → Read/Extract → Reconcile Conflicting Sources → Compile**); async execution (4×–15× tokens, up to 60 min) with pre-execution plan gates (`collaborative_planning: true`); Gemini Deep Research / Max (Interactions API), OpenAI Responses API (`web_search` + `background: true`, post-`o3-deep-research` shutdown), Claude Research, Perplexity Agent API & Fast Search (\$1/1K calls); auditing load-bearing claims & stale web indexes. |
| **3.2 Workspace Knowledge Hubs (Gemini Notebook & Notion MCP)** | 2.5 | **Gemini Notebook** (renamed from NotebookLM July 16, 2026: Drive auto-sync, Docs context injection, isolated per-notebook cloud computer, single-notebook isolation); **Notion Hosted Remote MCP** (`https://mcp.notion.com/mcp`, Streamable HTTP); **Notion 3.8** governance (Oct 13, 2026: read-only tokens, column-level permissions, client allowlists, human/agent version attribution). |
| **3.3 Local-First Knowledge Vaults (Obsidian MCP)** | 2.0 | Data sovereignty with zero cloud egress; direct-filesystem Obsidian MCP (`stdio`, wikilink traversal, path-traversal guards, read-only flags); local batched Ollama `/api/embed` (`qwen3-embedding:0.6b`, `nomic-embed-text`, `bge-m3`); optional Rust `obsidian-mcp` local Streamable HTTP daemon. |
| **3.4 Retrieval Strategy Selection** | 2.5 | Anthropic's ladder: start with **agentic search** (`grep`/`glob`/file reads for exact code symbols) → **long-context prompt caching** (static corpora <100K–200K tokens, 90%–97.5% read discount) → **PostgreSQL Hybrid RAG** (millions of chunks, <100 ms latency, multi-tenant RLS); Matryoshka Representation Learning (MRL) & unified multimodal `gemini-embedding-2` (3,072d). |
| **3.5 PostgreSQL `pgvector`: `halfvec`, HNSW & Hybrid RRF** | 4.0 | `pgvector` 0.8.4+ (fixes June 2026 HNSW vacuum graph corruption); `halfvec` (FP16: raises HNSW cap from 2,000d → **4,000d**, saves ~30%–50% RAM/storage); HNSW tuning (`m`, `ef_construction`, `hnsw.ef_search`); stored `tsvector` + GIN; SQL **Reciprocal Rank Fusion** ($k = 60$); second-stage cross-encoder reranking. |
| **3.6 Debugging Retrieval, Security & Groundedness** | 2.5 | `EXPLAIN (ANALYZE, BUFFERS)` query forensics; `hnsw.iterative_scan = 'relaxed_order'`; `FORCE ROW LEVEL SECURITY` + `SET LOCAL app.tenant_id`; OWASP `LLM01`/`LLM09`/`ASI06`; **Grounding Contracts** (server-assigned `[C1]` IDs, preventing Hallucinated Source Identity & Citation Drift, calibrated abstention) + local Promptfoo RAG checks (replacing slowed RAGAS). |

---

## 3. Key Architecture, Engineering Rules & Pitfalls

### Canonical Multi-Tenant PostgreSQL Hybrid Search Pattern
```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE doc_chunks (
  id          bigserial PRIMARY KEY,
  tenant_id   uuid NOT NULL,
  doc_id      text NOT NULL,
  section_ref text NOT NULL,
  content     text NOT NULL,
  metadata    jsonb NOT NULL DEFAULT '{}',
  embedding   halfvec(1536) NOT NULL,
  fts         tsvector GENERATED ALWAYS AS (to_tsvector('english', content)) STORED
);

CREATE INDEX doc_chunks_hnsw_idx ON doc_chunks
  USING hnsw (embedding halfvec_cosine_ops) WITH (m = 16, ef_construction = 128);
CREATE INDEX doc_chunks_fts_idx ON doc_chunks USING gin (fts);

ALTER TABLE doc_chunks ENABLE ROW LEVEL SECURITY;
ALTER TABLE doc_chunks FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON doc_chunks
  USING (tenant_id = current_setting('app.tenant_id', true)::uuid);
```

Always execute inside an explicit `BEGIN ... COMMIT` transaction (preventing connection-pool tenant leaks), fusing dense cosine rank and `ts_rank_cd` via $\text{RRF}(d) = \frac{1}{60 + r_{\text{vec}}(d)} + \frac{1}{60 + r_{\text{lex}}(d)}$, then optionally applying a second-stage reranker:

```typescript
import { Pool } from 'pg';
import pgvector from 'pgvector/pg';

export async function hybridSearch(pool: Pool, tenantId: string, vec: number[], text: string, limit = 10) {
  const client = await pool.connect();
  try {
    await pgvector.registerTypes(client);
    await client.query('BEGIN');
    await client.query(`SELECT set_config('app.tenant_id', $1, true)`, [tenantId]);
    await client.query(`SET LOCAL hnsw.ef_search = 100`);
    await client.query(`SET LOCAL hnsw.iterative_scan = 'relaxed_order'`);
    await client.query(`SET LOCAL hnsw.max_scan_tuples = 40000`);
    const { rows } = await client.query(`
      WITH v AS (
        SELECT id, doc_id, section_ref, content, RANK() OVER (ORDER BY embedding <=> $1::halfvec) AS r
        FROM doc_chunks ORDER BY embedding <=> $1::halfvec LIMIT 50
      ), k AS (
        SELECT id, doc_id, section_ref, content,
               RANK() OVER (ORDER BY ts_rank_cd(fts, plainto_tsquery('english', $2)) DESC) AS r
        FROM doc_chunks WHERE fts @@ plainto_tsquery('english', $2)
        ORDER BY ts_rank_cd(fts, plainto_tsquery('english', $2)) DESC LIMIT 50
      )
      SELECT COALESCE(v.id, k.id) AS id, COALESCE(v.doc_id, k.doc_id) AS doc_id,
             COALESCE(v.section_ref, k.section_ref) AS section_ref, COALESCE(v.content, k.content) AS content,
             (COALESCE(1.0 / (60 + v.r), 0.0) + COALESCE(1.0 / (60 + k.r), 0.0)) AS rrf_score
      FROM v FULL OUTER JOIN k ON v.id = k.id ORDER BY rrf_score DESC LIMIT $3`,
      [pgvector.toSql(vec), text, limit]
    );
    await client.query('COMMIT');
    return rows;
  } catch (err) { await client.query('ROLLBACK'); throw err; }
  finally { client.release(); }
}
```

* **Trap 1 — `ORDER BY ... DESC` Destroys HNSW (`Issues #835 / #691`):** HNSW operators (`<=>`, `<->`, `<#>`) only support **ascending** scans. Sorting `DESC` forces a full `Parallel Seq Scan` + heapsort (milliseconds → 24–70s).
* **Trap 2 — Selective `WHERE` Filters Collapse Recall (`Issue #721`):** HNSW traverses the graph *before* applying filters. Always enable `hnsw.iterative_scan = 'relaxed_order'` and verify with `EXPLAIN (ANALYZE, BUFFERS)` that high `LIMIT`s don't trigger a 53× planner fallback.
* **Trap 3 — Notion MCP Defaults to Full Read/Write:** OAuth inherits the user's full workspace permissions; always lock down with dedicated read-only tokens and Notion 3.8 column permissions.
* **Trap 4 — "Relevance Is Not Authorization":** System prompts never enforce multi-tenancy; require server session auth + `FORCE ROW LEVEL SECURITY` (non-superuser role) + transaction-local `SET LOCAL`.
* **Trap 5 — Gemini Deep Research Lacks Structured JSON Output:** Beta Interactions API does not support constrained JSON schemas or custom tools; run a separate M1 structured-extraction pass on the compiled report.

---

## 4. Tooling & Trade-Offs Comparison

| Retrieval / Research Pattern | Best Fit | Key Trade-Off / Constraint |
| :--- | :--- | :--- |
| **Agentic Filesystem Search (`grep`/`glob`)** | Small–medium codebases, exact symbol/flag lookups | Zero indexing overhead; fails on semantic/conceptual synonyms |
| **Long-Context Prompt Caching** | Static docs <100K–200K tokens | 90%–97.5% read discount; degrades under context rot beyond attention budget |
| **PostgreSQL `pgvector` Hybrid RAG** | Dynamic multi-tenant docs (up to tens of millions of chunks) | Atomic ACID sync + `FORCE RLS`; requires `EXPLAIN` tuning & `pgvector` 0.8.4+ |
| **Notion MCP vs. Obsidian MCP** | Team shared specs (Notion remote HTTP) vs. confidential local vaults (Obsidian `stdio` + Ollama) | Notion legacy SSE shuts down **Feb 23, 2027**; Obsidian keeps zero cloud egress |

---

## 5. Security, Governance & Dated Caveats
* **OWASP `LLM09:2026` (Vector & Embedding Weaknesses):** Raw embeddings are **not anonymized**—inversion attacks can reconstruct plaintext, triggering GDPR Article 33 breach notification. Omit raw similarity scores from public APIs (mitigates membership inference) and defend against retrieval poisoning/jamming.
* **OWASP `LLM01` & `ASI06`:** Wrap retrieved chunks in structural delimiters, sanitize Markdown/CSP to block image-exfiltration links, and tag passages with server-assigned `[C1]` IDs validated before returning answers.
* **Dated Deprecations:** OpenAI `o3-deep-research` / `o4-mini-deep-research` shut down **July 23, 2026**; Perplexity `sonar-deep-research` deprecated **Sept 27, 2026**; `gemini-embedding-2-preview` deprecated **Nov 6, 2026** (use `gemini-embedding-2`, GA Apr 22, 2026); Notion legacy SSE retires **Feb 23, 2027**; OpenAI `background: true` is incompatible with ZDR.

---

## 6. Practical Drills & Portfolio Mini-Project
* **Drills:** (1) Multi-provider Deep Research brief auditing conflicting sources; (2) Wire read-only Notion MCP + local Obsidian MCP into coding agents; (3) Tune filtered `pgvector` RRF queries using `EXPLAIN (ANALYZE, BUFFERS)` to eliminate sequential scan fallbacks.
* **Milestone 2 (Technical Docs Hybrid Search & Citation Engine):** Full-stack TypeScript search service on PostgreSQL 17+ (`pgvector` `halfvec` HNSW + `tsvector` GIN + SQL RRF + `FORCE RLS`) ingesting technical docs via `gemini-embedding-2` (or local Ollama), returning ranked passages with verified `[C1]` anchors and clean abstention on out-of-corpus queries.
* **Rubric (Gate 1):** *Pass:* Hybrid RRF returning traceable chunk IDs + clean abstention. *Production-Ready:* Verified HNSW index scan under filtered queries via `EXPLAIN ANALYZE`, `halfvec` storage savings, and transaction-scoped `FORCE RLS`.

---

## 7. Open Research Gaps
* **No Standardized Cross-Provider Deep Research Benchmarks:** Vendor figures (Linkup SealQA-0, Valyu DRACO, BrowseComp) lack neutral third-party replication.
* **OpenAI Replacement Model & Pricing Volatility:** Docs diverge across `gpt-5.6-sol`, `gpt-5.5`, and `GPT-6` for deep research; `gpt-5.6-sol` \$20/1M promotional rate expired after Nov 21, 2026 (\$30/1M list).
* **Preview Stability & Reranker Benchmarks:** Gemini Deep Research cost estimates (\$1–\$7/task) assume theoretical 50%–70% cache hit rates; reranker lifts (Voyage Rerank-3, Jina v3, Qwen3-Reranker-4B) are largely vendor-reported; `pgvector` 0.9.0 remains unreleased.

---

## 8. Curated Primary References
* Deep Research & Embeddings: [Google Deep Research Docs](https://aistudio.google.com/docs/deep-research) · [Gemini Embedding 2](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/embedding-2) · [OpenAI Models & Deprecations](https://developers.openai.com/api/docs/models/all) · [Perplexity Pricing & Agent API](https://docs.perplexity.ai/docs/getting-started/pricing)
* Knowledge Hubs & Retrieval: [Gemini Notebook Portal](https://notebook.google/) · [Notion MCP Guide](https://www.notion.com/help/notion-mcp) · [Notion 3.8 Releases](https://www.notion.com/releases/2026-10-13) · [Claude Agent SDK (Agentic vs. Semantic Search)](https://claude.com/resources/articles/building-agents-with-the-claude-agent-sdk)
* Database, Security & Evals: [pgvector Changelog & Issues](https://github.com/pgvector/pgvector/blob/master/CHANGELOG.md) · [OWASP LLM09:2026](https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/) · [Promptfoo RAG Evaluation](https://www.promptfoo.dev/docs/guides/evaluate-rag/)
