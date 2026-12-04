import type { ModuleContent } from "../types";

export const module03: ModuleContent = {
  slug: "03-ai-research-knowledge",
  code: "M03",
  canonicalNumber: 3,
  sequencePosition: 2,
  phase: 1,
  phaseLabelTh: "เฟส 1 · ปูรากฐานวิศวกรรม AI (เรียนต่อจาก M1 ก่อนไป M2)",
  accent: "teal",
  heroImage: "/images/phase-1-foundations.jpg",
  titleTh: "ระบบค้นคว้าอัตโนมัติและคลังความรู้ (Hybrid RAG & MCP)",
  titleEn: "AI Research & Knowledge Management",
  subtitleTh:
    "สร้างระบบ Deep Research แบบ Async, เชื่อมคลังความรู้ผ่าน Notion/Obsidian MCP และลงมือสร้าง PostgreSQL pgvector Hybrid Search (halfvec + tsvector + RRF) ที่แยก Tenant ปลอดภัยด้วย FORCE RLS",
  hours: 16,
  estimatedReadMin: 12,
  readingGuide: {
    whoShouldReadTh: "เรียนเป็นลำดับที่ 2 ต่อจาก M1 ทันที เพื่อสร้างฐานข้อมูลและระบบอ้างอิงที่แม่นยำก่อนไปออกแบบ Agent ใน M2",
    focusPointsTh: [
      "แยกให้ออกว่างานไหนควรใช้ Agentic Search (grep/glob), Long-Context Caching หรือ PostgreSQL Hybrid RAG",
      "Schema มาตรฐานของ pgvector 0.8.4+ (halfvec 4,000d + tsvector GIN + RRF k=60 + FORCE ROW LEVEL SECURITY)",
      "กับดัก Query Planner (ORDER BY DESC ทำลาย HNSW และ selective WHERE ต้องเปิด iterative_scan)",
    ],
    skippableTh: "ถ้าใช้เฉพาะคลังข้อมูลบนเซิร์ฟเวอร์ ไม่ได้ใช้ Obsidian ส่วนตัว สามารถอ่านบท 3.3 แบบผ่านๆ แล้วโฟกัสที่บท 3.5–3.6 เต็มที่ได้เลย",
  },
  tocGuide: [
    { id: "scope", titleTh: "ขอบเขตและเป้าหมาย", guideTh: "ทำไมต้องเรียน Hybrid RAG ก่อนสร้าง Agent" },
    { id: "lessons", titleTh: "โครงสร้าง 6 บทเรียนย่อย", guideTh: "ไล่จาก Deep Research → MCP → PostgreSQL pgvector" },
    { id: "simulator", titleTh: "ทดลองคำนวณ Reciprocal Rank Fusion (RRF)", guideTh: "ลองปรับอันดับ Vector vs Keyword เพื่อดูคะแนนรวม k=60" },
    { id: "architecture", titleTh: "โค้ดจริง PostgreSQL Schema + TypeScript RRF", guideTh: "ต้นแบบ SQL + TypeScript ที่พร้อมนำไปรันจริง" },
    { id: "comparison", titleTh: "เปรียบเทียบกลยุทธ์การค้นคืน", guideTh: "Agentic Search vs Long-Context vs Hybrid RAG" },
    { id: "security", titleTh: "OWASP LLM09:2026 & วันปิดตัว API", guideTh: "ทำไม Embedding ไม่ใช่ข้อมูลนิรนามตาม GDPR" },
    { id: "project", titleTh: "แบบฝึกหัด & Milestone 2", guideTh: "สเปก Technical Docs Hybrid Search + เกณฑ์ผ่าน Gate 1" },
    { id: "gaps", titleTh: "ช่องว่างที่ต้องตรวจเพิ่ม & แหล่งอ้างอิง", guideTh: "ความไม่แน่นอนของ Deep Research Preview และ pgvector 0.9" },
  ],
  prerequisitesTh: [
    "จบ Module 01 (Context Engineering, Zod)",
    "เขียน SQL พื้นฐานและเข้าใจ PostgreSQL (JOIN, Index, Transaction)",
    "ติดตั้ง PostgreSQL 17+ พร้อมส่วนขยาย pgvector 0.8.4+ และบัญชี Notion / Obsidian",
  ],
  stackTags: ["PostgreSQL 17+", "pgvector 0.8.4+ (halfvec)", "tsvector GIN", "SQL RRF", "Notion 3.8 MCP", "Obsidian MCP", "Ollama", "Promptfoo"],
  inScopeTh: [
    "วงจร 5-Stage Autonomous Deep Research (Plan → Search → Extract → Reconcile → Compile)",
    "การเชื่อมต่อและคุมสิทธิ์คลังความรู้ (Gemini Notebook, Notion 3.8 Remote MCP, Obsidian Local-First MCP)",
    "กรอบตัดสินใจเลือก Agentic Search vs. Long-Context Caching vs. Hybrid Vector RAG",
    "PostgreSQL pgvector 0.8.4+ (halfvec + tsvector + RRF + Reranking), EXPLAIN Forensics, FORCE RLS และ Grounding Contracts",
  ],
  deferredTh: [
    "Workflow Orchestration หลายขั้นตอน & AGENTS.md → Module 02",
    "Docs-as-Code, Diátaxis & Vale Linting → Module 04",
    "Text-to-SQL และ DuckDB-Wasm → Module 06",
    "การสร้าง Stateless MCP Server จากศูนย์ → Module 07 · CI Gate เต็มรูปแบบ → Module 08",
  ],
  lessons: [
    {
      id: "m03-l1",
      code: "3.1",
      titleTh: "Deep Research Agents & Programmatic Research APIs",
      hours: 2.5,
      summaryTh: "รันงานวิจัยอัตโนมัติแบบ Async (ใช้ Token 4×–15×, นานถึง 60 นาที) พร้อมด่านอนุมัติแผนก่อนเสียค่าค้นหา",
      keyConcepts: ["5-Stage Loop + collaborative_planning: true", "Gemini Deep Research / Max (Interactions API)", "OpenAI Responses API (หลังปิด o3-deep-research)", "Perplexity Agent API & Fast Search ($1/1K)"],
    },
    {
      id: "m03-l2",
      code: "3.2",
      titleTh: "Workspace Knowledge Hubs: Gemini Notebook & Notion MCP",
      hours: 2.5,
      summaryTh: "จัดการความรู้ระดับทีมบนคลาวด์พร้อมการจำกัดสิทธิ์ Token แบบ Read-Only และ Column Permissions",
      keyConcepts: ["Gemini Notebook (รีแบรนด์ 16 ก.ค. 2026)", "Notion Remote MCP (Streamable HTTP)", "Notion 3.8 Column Permissions & Client Allowlists", "Legacy SSE ปิดถาวร 23 ก.พ. 2027"],
    },
    {
      id: "m03-l3",
      code: "3.3",
      titleTh: "Local-First Knowledge Vaults: Obsidian MCP & Local Embeddings",
      hours: 2.0,
      summaryTh: "สร้างคลังความรู้ส่วนตัวที่ข้อมูลไม่ออกจากเครื่อง 100% ด้วย Obsidian stdio MCP และ Ollama",
      keyConcepts: ["Zero Cloud Egress Data Sovereignty", "Path-Traversal Guard & Read-Only Flags", "Ollama Batched /api/embed (qwen3-embedding, bge-m3)", "Wikilink Graph Traversal"],
    },
    {
      id: "m03-l4",
      code: "3.4",
      titleTh: "เลือกกลยุทธ์ค้นคืน: Agentic Search vs. Caching vs. Vector RAG",
      hours: 2.5,
      summaryTh: "ใช้บันไดตัดสินใจของ Anthropic ไม่ต้องลง Vector DB เกินความจำเป็น และเข้าใจ Multimodal Embedding",
      keyConcepts: ["Agentic grep/glob สำหรับโค้ด", "Long-Context Cache (<100K–200K tokens)", "Matryoshka Representation Learning (MRL)", "gemini-embedding-2 (3,072d Multimodal)"],
    },
    {
      id: "m03-l5",
      code: "3.5",
      titleTh: "PostgreSQL pgvector: halfvec, HNSW และ Hybrid RRF",
      hours: 4.0,
      summaryTh: "ออกแบบตารางค้นหาแบบผสม Dense + Lexical ใน PostgreSQL เดิมโดยไม่ต้องเพิ่ม Vector DB แยก",
      keyConcepts: ["pgvector 0.8.4+ (แก้บั๊ก HNSW Vacuum Corruption)", "halfvec (FP16) เพิ่มเพดานจาก 2,000d → 4,000d", "HNSW (m, ef_construction, ef_search) + GIN", "SQL Reciprocal Rank Fusion (k = 60) + Reranking"],
    },
    {
      id: "m03-l6",
      code: "3.6",
      titleTh: "ดีบัก Query Planner, Multi-Tenant RLS & Groundedness",
      hours: 2.5,
      summaryTh: "ตรวจแผนการรันด้วย EXPLAIN (ANALYZE, BUFFERS), ล็อกสิทธิ์ด้วย FORCE RLS และตรวจสอบการอ้างอิงด้วย Promptfoo",
      keyConcepts: ["Issues #835/#691 (ORDER BY DESC Trap)", "Issue #721 + hnsw.iterative_scan = 'relaxed_order'", "FORCE ROW LEVEL SECURITY + SET LOCAL", "Grounding Contracts ([C1]) & Calibrated Abstention"],
    },
  ],
  widget: "rrf",
  architectureTitleTh: "Schema มาตรฐาน PostgreSQL 17+ / pgvector 0.8.4+ และโค้ด TypeScript RRF",
  architectureFlow: `[User Query + Verified tenantId]
   ├──► Dense Vector Search (halfvec HNSW <=> LIMIT 50)
   └──► Lexical Search (tsvector GIN @@ plainto_tsquery LIMIT 50)
               │
               ▼  (Transaction: BEGIN → set_config('app.tenant_id') → SET LOCAL iterative_scan)
[SQL FULL OUTER JOIN + RRF (k = 60)] ──► [Optional Cross-Encoder Reranker]
               │
               ▼
[Tag Server IDs: [C1], [C2]] ──► [LLM Answer + Server-Side Citation Validator]`,
  codeBlocks: [
    {
      titleTh: "PostgreSQL 17+ Canonical Hybrid Search & FORCE RLS Schema",
      lang: "sql",
      code: `CREATE EXTENSION IF NOT EXISTS vector;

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
  USING (tenant_id = current_setting('app.tenant_id', true)::uuid);`,
    },
    {
      titleTh: "TypeScript Transaction-Scoped Hybrid RRF Query (pg + pgvector/pg)",
      lang: "typescript",
      code: `import { Pool } from "pg";
import pgvector from "pgvector/pg";

export async function hybridSearch(pool: Pool, tenantId: string, vec: number[], text: string, limit = 10) {
  const client = await pool.connect();
  try {
    await pgvector.registerTypes(client);
    await client.query("BEGIN");
    await client.query("SELECT set_config('app.tenant_id', $1, true)", [tenantId]);
    await client.query("SET LOCAL hnsw.ef_search = 100");
    await client.query("SET LOCAL hnsw.iterative_scan = 'relaxed_order'");
    await client.query("SET LOCAL hnsw.max_scan_tuples = 40000");

    const { rows } = await client.query(
      \`WITH v AS (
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
       FROM v FULL OUTER JOIN k ON v.id = k.id ORDER BY rrf_score DESC LIMIT $3\`,
      [pgvector.toSql(vec), text, limit]
    );
    await client.query("COMMIT");
    return rows;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}`,
    },
  ],
  traps: [
    {
      titleTh: "กับดัก 1 · ORDER BY ... DESC ทำลาย HNSW Index ทันที (Issues #835 / #691)",
      detailTh: "ตัวดำเนินการระยะทางของ HNSW (<=>, <->, <#>) รองรับเฉพาะการเรียงจากน้อยไปมาก (ASC) หากเผลอใส่ DESC ระบบจะหลุดไปทำ Parallel Seq Scan จากหลักมิลลิวินาทีกลายเป็น 24–70 วินาที",
    },
    {
      titleTh: "กับดัก 2 · กรอง WHERE บน HNSW โดยไม่เปิด iterative_scan",
      detailTh: "HNSW เดินกราฟก่อนเช็กเงื่อนไข WHERE ทำให้ผลลัพธ์หายเกือบหมดเมื่อกรองแคบ ต้องเปิด hnsw.iterative_scan = 'relaxed_order' และตรวจด้วย EXPLAIN (ANALYZE, BUFFERS)",
    },
    {
      titleTh: "กับดัก 3 · Notion MCP ค่าเริ่มต้นมีสิทธิ์ Read/Write เต็มพื้นที่",
      detailTh: "การต่อ OAuth จะได้สิทธิ์ตามบัญชีผู้ใช้ทั้งหมด หากไม่แยก Read-Only Token หรือเปิด Notion 3.8 Column Permissions Agent อาจเผลอแก้ไขเอกสารสำคัญได้",
    },
    {
      titleTh: "กับดัก 4 · 'Relevance ไม่ใช่ Authorization'",
      detailTh: "ห้ามใช้ System Prompt สั่งให้ดูเฉพาะข้อมูลลูกค้า A ต้องล็อกสิทธิ์ 3 ชั้น: Session Auth ฝั่ง Server + FORCE RLS บน Role ที่ไม่ใช่ Superuser + SET LOCAL ใน Transaction",
    },
    {
      titleTh: "กับดัก 5 · Gemini Deep Research API ยังไม่รองรับ Structured JSON",
      detailTh: "Beta Interactions API ไม่รองรับ JSON Schema หรือ Function Calling ต้องนำรายงานที่ได้มารันผ่านรอบ Structured Extraction ของ M1 แยกอีกขั้นตอน",
    },
  ],
  comparison: {
    titleTh: "เลือกสถาปัตยกรรมการค้นคืนให้ตรงกับขนาดข้อมูล",
    headers: ["กลยุทธ์", "เหมาะกับงานแบบไหน", "ข้อจำกัดสำคัญ"],
    rows: [
      ["Agentic Search (grep/glob)", "โค้ดเบสขนาดเล็ก–กลาง ที่ต้องการชื่อตัวแปร/สัญลักษณ์เป๊ะ", "ไม่ต้องสร้าง Index แต่หาคำพ้องความหมายเชิงแนวคิดไม่ได้"],
      ["Long-Context Prompt Caching", "เอกสารคงที่ขนาดต่ำกว่า 100K–200K Tokens", "ลดราคาอ่าน 90%–97.5% แต่เจอ Context Rot ถ้ายาวเกินงบ Attention"],
      ["PostgreSQL pgvector Hybrid RAG", "คลังเอกสารขนาดใหญ่ (หลักล้านชิ้น) เปลี่ยนแปลงบ่อยและมีหลาย Tenant", "ซิงก์แบบ ACID + FORCE RLS ใน DB เดิม แต่ต้องจูน HNSW และตรวจ EXPLAIN"],
      ["Notion MCP vs. Obsidian MCP", "เอกสารทีมบนคลาวด์ (Notion HTTP) vs. บันทึกลับบนเครื่อง (Obsidian stdio)", "Notion SSE ปิด 23 ก.พ. 2027 · Obsidian ปลอด Cloud Egress 100%"],
    ],
  },
  securityAndCaveatsTh: [
    "OWASP LLM09:2026 — เวกเตอร์ Embedding ไม่ใช่ข้อมูลนิรนาม (Not Anonymized): การโจมตีแบบ Embedding Inversion สามารถกู้คืนข้อความต้นฉบับได้ การรั่วไหลของ Vector Store เข้าข่ายต้องแจ้งเหตุตาม GDPR Article 33",
    "ซ่อนค่า Similarity Distance ดิบไม่ให้ส่งออกไปฝั่ง Public API (ป้องกัน Membership Inference) และใช้ Server-Assigned Citation IDs ([C1]) ป้องกันการแต่งแหล่งอ้างอิงปลอม",
    "API ที่ปิดตัวแล้ว: OpenAI o3-deep-research / o4-mini-deep-research ปิดถาวร 23 ก.ค. 2026, Perplexity sonar-deep-research ยกเลิก 27 ก.ย. 2026 และ gemini-embedding-2-preview ยกเลิก 6 พ.ย. 2026 (ใช้ gemini-embedding-2)",
  ],
  drillsTh: [
    "สร้างโจทย์ Deep Research เปรียบเทียบข้อมูลขัดแย้งข้ามค่ายพร้อมตรวจสอบแหล่งปฐมภูมิ",
    "เชื่อม Notion MCP แบบ Read-Only คู่กับ Obsidian Vault บนเครื่องเข้ากับ Coding Agent",
    "รัน EXPLAIN (ANALYZE, BUFFERS) บน pgvector เพื่อยืนยันว่าใช้ HNSW Index Scan จริงภายใต้เงื่อนไขกรอง Tenant",
  ],
  milestone: {
    id: "milestone-2",
    code: "Milestone 2",
    titleTh: "Technical Docs Hybrid Search & Citation Engine",
    deliverableTh:
      "บริการค้นหา Full-Stack TypeScript บน PostgreSQL 17+ (pgvector halfvec HNSW + tsvector GIN + SQL RRF + FORCE RLS) คืนข้อความพร้อมรหัสอ้างอิง [C1] ที่ตรวจสอบได้ และปฏิเสธชัดเจนเมื่อคำถามอยู่นอกคลังข้อมูล",
    passRubricTh: "Hybrid RRF คืนรหัสอ้างอิงตรวจสอบได้ และปฏิเสธคำถามนอกคลังอย่างแม่นยำ",
    distinctionRubricTh: "ยืนยัน HNSW Index Scan ผ่าน EXPLAIN ANALYZE ภายใต้ตัวกรอง, ใช้ halfvec ประหยัด RAM และแยกสิทธิ์ด้วย FORCE RLS",
  },
  openGapsTh: [
    "ยังไม่มี Benchmark กลางที่เป็นอิสระเปรียบเทียบความแม่นยำและต้นทุนของ Deep Research ข้ามค่าย",
    "เอกสาร OpenAI แนะนำรุ่นแทน o3-deep-research ไม่ตรงกัน (gpt-5.6-sol vs gpt-5.5 vs GPT-6) และราคาโปร \$20/1M ของ gpt-5.6-sol สิ้นสุดหลัง 21 พ.ย. 2026",
    "ตัวเลข Reranker Lift (Voyage Rerank-3, Jina v3, Qwen3-Reranker-4B) ส่วนใหญ่มาจากรายงานผู้ผลิต และ pgvector 0.9.0 ยังไม่ออกรุ่นเสถียร",
  ],
  references: [
    { label: "Google AI Studio — Gemini Deep Research", url: "https://aistudio.google.com/docs/deep-research", groupTh: "Deep Research" },
    { label: "Google Cloud — Gemini Embedding 2", url: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/embedding-2", groupTh: "Embeddings" },
    { label: "Notion Help — Notion MCP & 3.8 Releases", url: "https://www.notion.com/help/notion-mcp", groupTh: "Knowledge Hubs" },
    { label: "Anthropic — Agentic vs. Semantic Search", url: "https://claude.com/resources/articles/building-agents-with-the-claude-agent-sdk", groupTh: "Retrieval" },
    { label: "pgvector — Official Changelog & Issues", url: "https://github.com/pgvector/pgvector/blob/master/CHANGELOG.md", groupTh: "PostgreSQL" },
    { label: "OWASP — LLM09:2026 Vector & Embedding Weaknesses", url: "https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/", groupTh: "Security" },
    { label: "Promptfoo — Evaluating RAG Pipelines", url: "https://www.promptfoo.dev/docs/guides/evaluate-rag/", groupTh: "Evaluation" },
  ],
};
