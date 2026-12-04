import type { LessonDeepDive } from "../types";

export const M03_LESSONS: Record<string, LessonDeepDive> = {
  "m03-l1": {
    whyItMattersTh:
      "การค้นหาข้อมูลเชิงลึกด้วย AI ไม่ใช่แค่การส่งคำถามเข้าแชตแล้วรอคำตอบใน 5 วินาทีอีกต่อไป Deep Research Agents ปี 2026 ทำงานแบบ Asynchronous ยาวได้ถึง 60 นาที ใช้ Token 4–15 เท่า เพื่อสืบค้นหลายสิบแหล่งและเทียบข้อขัดแย้งให้เรา",
    sections: [
      {
        headingTh: "1. วงจร 5 ขั้นของ Autonomous Deep Research",
        bodyTh:
          "ระบบ Deep Research สมัยใหม่ทำงานเป็น 5 ขั้นตอนอัตโนมัติ: (1) วางแผนแตกคำถามย่อย (Plan) → (2) ค้นหาและเปิดอ่านเว็บ (Search/Browse) → (3) สกัดข้อเท็จจริง (Read/Extract) → (4) เทียบและชี้จุดที่แหล่งข่าวขัดแย้งกัน (Reconcile Conflicting Sources) → (5) เรียบเรียงรายงาน (Compile)",
        bulletsTh: [
          "Pre-Execution Plan Gate: เปิดโหมด collaborative_planning: true เพื่อตรวจแก้แผนการค้นหาก่อนปล่อยรันจริง ป้องกันการเสียเวลาและ Token 4×–15× ไปผิดทิศ",
          "เครื่องมือหลักปลายปี 2026: Gemini Deep Research / Max (Interactions API), OpenAI Responses API (web_search + background: true หลังปิด o3-deep-research และ o4-mini-deep-research เมื่อ 23 ก.ค. 2026), Claude Research และ Perplexity Agent API / Fast Search ($1 ต่อ 1,000 calls; หลังยกเลิก sonar-deep-research เมื่อ 27 ก.ย. 2026)",
        ],
      },
      {
        headingTh: "2. ข้อจำกัดสำคัญและวิธีตรวจจับข้อมูลล้าสมัย",
        bodyTh:
          "Gemini Deep Research รุ่น Beta ยังไม่รองรับ Structured JSON Output หรือ Custom Tools โดยตรง จึงต้องส่งรายงานที่ได้ไปเข้าขั้นตอนสกัด JSON แยกต่างหาก (จาก Module 01) และห้ามลืมว่าโหมด background: true ของ OpenAI ไม่รองรับ ZDR (store: false) นอกจากนี้ควรตรวจสอบ Load-Bearing Claims (ตัวเลข/วันที่ที่ชี้ขาดการตัดสินใจ) จากแหล่งปฐมภูมิเสมอเพราะดัชนีเว็บอาจล้าสมัย",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างรูปแบบการรัน Async Deep Research + แยกขั้นตอนสกัด JSON",
      lang: "typescript",
      code: `// ขั้นที่ 1: รัน Deep Research แบบ Async (เช่นผ่าน Responses API background: true)
// ขั้นที่ 2: เมื่อได้รายงาน Markdown ครบแล้ว ค่อยส่งเข้าขั้นตอนสกัดโครงสร้างด้วย Zod
export interface VerifiedClaim {
  claim: string;
  sourceUrl: string;
  publishedDate: string;
  conflictsFound: boolean;
}

export function flagUnverifiedClaims(claims: VerifiedClaim[]) {
  return claims.filter((c) => !c.sourceUrl.startsWith("https://") || c.conflictsFound);
}`,
    },
    doListTh: [
      "เปิด Plan Gate ให้มนุษย์ตรวจขอบเขตการค้นหาก่อนปล่อย Deep Research รันงานใหญ่",
      "ตรวจซ้ำตัวเลขราคา วันที่ และคำกล่าวอ้างหลัก (Load-Bearing Claims) จากเอกสารทางการเสมอ",
    ],
    dontListTh: [
      "อย่าคาดหวังว่า Gemini Deep Research Beta จะคืน JSON ตาม Schema โดยตรง ให้แยก Pass สกัดข้อมูล",
      "อย่าใช้ OpenAI background: true กับข้อมูลที่ติดข้อกำหนด Zero Data Retention (ZDR)",
    ],
    keyTakeawayTh:
      "Deep Research APIs คุ้มค่ามากกับงานสำรวจที่ต้องเทียบหลายแหล่ง แต่ต้องคุมด้วย Plan Gate และตรวจความถูกต้องของแหล่งอ้างอิงหลักเสมอ",
  },

  "m03-l2": {
    whyItMattersTh:
      "ความรู้ส่วนใหญ่ของทีมวิศวกรรมไม่ได้อยู่ในไฟล์โค้ด แต่อยู่ใน Google Drive และ Notion การเชื่อมต่อ Workspace Knowledge Hubs ผ่าน MCP อย่างถูกวิธีช่วยให้ AI อ่านสเปกทีมได้สดๆ โดยไม่เสี่ยงทำข้อมูลรั่วหรือเผลอไปลบเอกสาร",
    sections: [
      {
        headingTh: "1. Gemini Notebook (เดิมคือ NotebookLM)",
        bodyTh:
          "Google เปลี่ยนชื่อ NotebookLM เป็น Gemini Notebook เมื่อ 16 ก.ค. 2026 โดยยกระดับให้เชื่อมกับ Google Drive แบบ Auto-sync, ดึงบริบทเข้า Google Docs และมี Cloud Computer แยกเฉพาะแต่ละสมุดบันทึก (Single-Notebook Isolation) เหมาะมากกับการสังเคราะห์เอกสารโครงการโดยไม่ให้ข้อมูลข้ามโปรเจกต์ปนกัน",
      },
      {
        headingTh: "2. Notion Hosted Remote MCP & การคุมสิทธิ์ใน Notion 3.8",
        bodyTh:
          "Notion เปิดให้บริการ Hosted Remote MCP ที่ https://mcp.notion.com/mcp บน Streamable HTTP (หมายเหตุ: Legacy SSE จะปิดตัววันที่ 23 ก.พ. 2027) แต่มีกับดักใหญ่คือ OAuth เริ่มต้นจะสืบทอดสิทธิ์ Read/Write ทั้ง Workspace ของผู้ใช้! จึงต้องล็อกสิทธิ์ด้วยฟีเจอร์ Notion 3.8 (ออก 13 ต.ค. 2026):",
        bulletsTh: [
          "ออก Read-Only Token เฉพาะงานอ่านเอกสาร และเปิด Column-Level Permissions ซ่อนคอลัมน์ความลับ",
          "ตั้งค่า Client Allowlists จำกัดเฉพาะแอป AI ที่อนุญาต และเปิดดู Human/Agent Version Attribution เพื่อตรวจสอบย้อนหลังได้เสมอ",
        ],
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการตั้งค่า Notion Remote MCP แบบ Streamable HTTP (แทน SSE เดิม)",
      lang: "json",
      code: `{
  "mcpServers": {
    "notion-readonly": {
      "transport": "streamable-http",
      "url": "https://mcp.notion.com/mcp",
      "headers": {
        "Authorization": "Bearer \${NOTION_READONLY_MCP_TOKEN}"
      }
    }
  }
}`,
    },
    doListTh: [
      "ใช้ Read-Only Token และ Column-Level Permissions ใน Notion 3.8 ทุกครั้งที่ต่อให้ Agent",
      "ย้ายจาก Legacy SSE มาใช้ Streamable HTTP ก่อนเส้นตาย 23 ก.พ. 2027",
    ],
    dontListTh: [
      "อย่าต่อ Notion MCP ด้วยสิทธิ์ Admin OAuth ส่วนตัวโดยไม่จำกัดสิทธิ์เขียน/ลบ",
      "อย่าเชื่อมเอกสารความลับข้ามโปรเจกต์ไว้ใน Notebook เดียวกันหากต้องการแยกขอบเขตข้อมูล",
    ],
    keyTakeawayTh:
      "เชื่อมคลังความรู้ทีมผ่าน Remote MCP ด้วยหลักสิทธิ์น้อยที่สุด (Read-Only + Column Permissions) เพื่อป้องกัน Agent แก้ไขหรืออ่านข้อมูลเกินขอบเขต",
  },

  "m03-l3": {
    whyItMattersTh:
      "สำหรับบันทึกส่วนตัว สัญญาลูกค้า หรือเอกสารสถาปัตยกรรมที่ห้ามส่งขึ้นคลาวด์เด็ดขาด แนวทาง Local-First Vault (Obsidian + Local MCP + Ollama Embeddings) ให้คุณค้นหาเชิงความหมายได้เต็มรูปแบบโดยข้อมูลไม่ออกจากเครื่องแม้แต่ไบต์เดียว",
    sections: [
      {
        headingTh: "1. Obsidian MCP แบบ Direct-Filesystem (Zero Cloud Egress)",
        bodyTh:
          "แทนที่จะอัปโหลดไฟล์ Markdown ขึ้นเซิร์ฟเวอร์ภายนอก เราเชื่อมต่อ Obsidian Vault ผ่าน MCP แบบ stdio (หรือ Rust obsidian-mcp บน Local Streamable HTTP) ทำให้ Agent ไล่ตามลิงก์ [[Wikilink]] และอ่านบันทึกได้โดยตรงบนเครื่อง",
        bulletsTh: [
          "Path-Traversal Guards: บังคับให้ MCP Server ตรวจว่า Path ที่ร้องขออยู่ภายในโฟลเดอร์ Vault เท่านั้น กันการหลอกอ่านไฟล์ระบบอย่าง ~/.ssh หรือ .env",
          "Read-Only Flags: เปิดโหมดอ่านอย่างเดียวเป็นค่าเริ่มต้น เว้นแต่ต้องการให้ Agent ช่วยสร้างบันทึกในโฟลเดอร์ Inbox เฉพาะ",
        ],
      },
      {
        headingTh: "2. สร้าง Embedding ในเครื่องด้วย Ollama /api/embed",
        bodyTh:
          "สามารถสร้างเวกเตอร์แบบ Batch ในเครื่องผ่าน Endpoint /api/embed ของ Ollama โดยเลือกโมเดลที่เหมาะกับภาษาและขนาดเครื่อง เช่น qwen3-embedding:0.6b, nomic-embed-text หรือ bge-m3 (รองรับหลายภาษาและภาษาไทยได้ดี) โดยเสียค่า API เป็นศูนย์",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการเรียก Ollama /api/embed แบบ Batch ใน TypeScript",
      lang: "typescript",
      code: `export async function embedLocalBatch(texts: string[], model = "bge-m3"): Promise<number[][]> {
  const res = await fetch("http://127.0.0.1:11434/api/embed", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, input: texts }),
  });
  if (!res.ok) throw new Error(\`Ollama embed failed: \${res.status}\`);
  const data = (await res.json()) as { embeddings: number[][] };
  return data.embeddings;
}`,
    },
    doListTh: [
      "เปิด Path-Traversal Guard และ Read-Only Flag ให้ Local Obsidian MCP เสมอ",
      "ใช้ Ollama /api/embed แบบ Batch เพื่อลด Overhead ของ HTTP Request เวลา Index หลายร้อยไฟล์",
    ],
    dontListTh: [
      "อย่าชี้ MCP Server ไปที่ Home Directory ทั้งหมด ให้จำกัดเฉพาะโฟลเดอร์ Vault เท่านั้น",
      "อย่าส่งไฟล์ความลับใน Vault ขึ้น Cloud Embedding API หากตั้งใจทำ Local-First Sovereignty",
    ],
    keyTakeawayTh:
      "Obsidian MCP + Ollama Local Embeddings มอบความสามารถค้นหาเชิงความหมายระดับองค์กรโดยรักษาอธิปไตยข้อมูล 100% บนเครื่องของคุณ",
  },

  "m03-l4": {
    whyItMattersTh:
      "ไม่ใช่ทุกปัญหาที่ต้องรีบสร้าง Vector Database! การเลือกกลยุทธ์ค้นคืนที่ผิดระดับจะทำให้เสียเวลาสร้าง Pipeline ซับซ้อนเกินจำเป็น หรือในทางกลับกันทำให้ระบบช้าและเปลืองเงินมหาศาลเมื่อข้อมูลโตขึ้น",
    sections: [
      {
        headingTh: "1. บันได 3 ขั้นในการเลือกกลยุทธ์ค้นคืน (Anthropic's Ladder)",
        bodyTh:
          "เลือกจากวิธีที่เรียบง่ายที่สุดก่อน แล้วค่อยขยับขั้นเมื่อขนาดข้อมูลหรือโจทย์บังคับ:",
        bulletsTh: [
          "ขั้นที่ 1 — Agentic Search (grep / glob / อ่านไฟล์ตรง): ดีที่สุดสำหรับโค้ดเบสขนาดเล็ก–กลางและการหาชื่อฟังก์ชัน/ตัวแปรเป๊ะๆ ไม่ต้องเสียเวลาทำ Index แต่จะหาคำพ้องความหมายเชิงแนวคิดไม่เจอ",
          "ขั้นที่ 2 — Long-Context Prompt Caching: ดีที่สุดสำหรับคลังเอกสารนิ่งขนาดไม่เกิน 100K–200K Tokens เพราะได้ส่วนลดอ่าน 90%–97.5% และไม่ต้องหั่น Chunk ให้บริบทขาด",
          "ขั้นที่ 3 — PostgreSQL Hybrid RAG: จำเป็นเมื่อข้อมูลมีขนาดใหญ่ (หลักแสนถึงสิบล้าน Chunk), อัปเดตบ่อย, ต้องการ Latency <100 ms และต้องแยกสิทธิ์ Multi-Tenant ด้วย Row-Level Security",
        ],
      },
      {
        headingTh: "2. Matryoshka (MRL) & Unified Multimodal Embeddings",
        bodyTh:
          "โมเดล Embedding ยุค 2026 อย่าง gemini-embedding-2 (GA 22 เม.ย. 2026; ตัว preview ปิดใช้ 6 พ.ย. 2026) รองรับสูงสุด 3,072 มิติแบบ Multimodal และใช้เทคนิค Matryoshka Representation Learning (MRL) ทำให้เราสามารถย่อมิติลงเหลือ 1,536 หรือ 768 มิติเพื่อลด RAM/ดิสก์ได้โดยเสียความแม่นยำเพียงเล็กน้อย",
      },
    ],
    codeExample: {
      titleTh: "Decision Helper: เลือกกลยุทธ์ค้นคืนตามขนาดข้อมูลและโจทย์ Multi-Tenancy",
      lang: "typescript",
      code: `export function chooseRetrievalStrategy(opts: {
  totalTokens: number;
  multiTenant: boolean;
  isExactCodeLookup: boolean;
}) {
  if (opts.isExactCodeLookup && opts.totalTokens < 500_000) return "agentic-grep-glob";
  if (!opts.multiTenant && opts.totalTokens <= 150_000) return "long-context-prompt-cache";
  return "postgresql-pgvector-hybrid-rag";
}`,
    },
    doListTh: [
      "เริ่มจาก Agentic Search หรือ Prompt Caching ก่อนเสมอถ้าข้อมูลยังไม่เกิน 150K–200K Tokens",
      "ใช้ MRL ลดมิติ Embedding ลงเป็น 1,536d คู่กับ halfvec เพื่อประหยัด RAM ฐานข้อมูล",
    ],
    dontListTh: [
      "อย่าสร้าง Vector DB แยกต่างหากถ้าเอกสารทั้งหมดมีแค่ 50 หน้าและไม่ค่อยเปลี่ยน",
      "อย่าใช้ Pure Vector Search อย่างเดียวกับงานค้นหา Error Code หรือชื่อ API เป๊ะๆ (ต้องมี Keyword/FTS ด้วย)",
    ],
    keyTakeawayTh:
      "เลือก Agentic Search สำหรับโค้ด, Prompt Caching สำหรับเอกสารนิ่ง <200K Tokens และ PostgreSQL Hybrid RAG เมื่อต้องรองรับข้อมูลใหญ่หรือ Multi-Tenant",
  },

  "m03-l5": {
    whyItMattersTh:
      "สำหรับนักพัฒนาเว็บที่ใช้ PostgreSQL อยู่แล้ว คุณไม่จำเป็นต้องดูแล Vector Database แยกอีกตัว (ซึ่งทำให้ข้อมูลและสิทธิ์ผู้ใช้ซิงก์หลุดกันได้ง่าย) PostgreSQL 17+ กับ pgvector 0.8.4+ ทำ Hybrid Search (Vector + Keyword + RRF) ได้ครบจบใน ACID Transaction เดียว",
    sections: [
      {
        headingTh: "1. ทำไมต้อง pgvector 0.8.4+ และคอลัมน์แบบ halfvec",
        bodyTh:
          "pgvector 0.8.4+ แก้บั๊ก HNSW Vacuum Graph Corruption ที่พบในเดือน มิ.ย. 2026 (แนะนำ 0.8.7 ขึ้นไป) และการเก็บเวกเตอร์ด้วยชนิด halfvec (FP16) แทน vector (FP32) ให้ประโยชน์สองต่อทันที:",
        bulletsTh: [
          "ขยายเพดานดัชนี HNSW จากเดิมสูงสุด 2,000 มิติ เป็น 4,000 มิติ (รองรับ gemini-embedding-2 3,072d ได้สบาย)",
          "ลดขนาด RAM และ Storage ลงได้ 30%–50% แทบไม่เสียความแม่นยำ",
          "จูน HNSW Index ด้วย m = 16, ef_construction = 128 และปรับ hnsw.ef_search = 100 ตอนคิวรี",
        ],
      },
      {
        headingTh: "2. SQL Reciprocal Rank Fusion (RRF, k = 60) + Reranking",
        bodyTh:
          "คะแนน Cosine Distance กับคะแนนคำค้น tsvector อยู่คนละสเกลกันจึงนำมาบวกตรงๆ ไม่ได้ สูตร RRF แก้ปัญหานี้ด้วยการนำ 'อันดับ (Rank)' ของทั้งสองฝั่งมาคำนวณเป็น 1/(60 + r_vec) + 1/(60 + r_lex) แล้วคัด Top 20–50 ชิ้นส่งต่อให้ Cross-Encoder Reranker จัดอันดับสุดท้ายให้เฉียบคมขึ้น",
      },
    ],
    codeExample: {
      titleTh: "SQL DDL มาตรฐาน: halfvec HNSW + Stored tsvector GIN + FORCE RLS",
      lang: "sql",
      code: `CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE doc_chunks (
  id          bigserial PRIMARY KEY,
  tenant_id   uuid NOT NULL,
  doc_id      text NOT NULL,
  section_ref text NOT NULL,
  content     text NOT NULL,
  embedding   halfvec(1536) NOT NULL,
  fts         tsvector GENERATED ALWAYS AS (to_tsvector('english', content)) STORED
);

CREATE INDEX doc_chunks_hnsw_idx ON doc_chunks
  USING hnsw (embedding halfvec_cosine_ops) WITH (m = 16, ef_construction = 128);
CREATE INDEX doc_chunks_fts_idx ON doc_chunks USING gin (fts);`,
    },
    doListTh: [
      "ใช้ halfvec + tsvector GIN + SQL RRF (k = 60) ภายใน PostgreSQL เพื่อรักษาความสอดคล้องแบบ ACID",
      "เรียงผลลัพธ์จากตัวดำเนินการ HNSW (<=>) แบบ ASC เสมอ",
    ],
    dontListTh: [
      "ห้ามสั่ง ORDER BY embedding <=> $1 DESC เด็ดขาด เพราะจะทำลาย HNSW Index และตกไปเป็น Seq Scan ช้าลงหลายสิบวินาที (Issue #835)",
      "ห้ามใช้ pgvector รุ่นต่ำกว่า 0.8.4 บนระบบที่มีการลบ/อัปเดตเอกสารบ่อย",
    ],
    keyTakeawayTh:
      "PostgreSQL 17+ พร้อม pgvector halfvec, tsvector GIN และ SQL RRF (k=60) คือสถาปัตยกรรม Hybrid RAG ที่คุ้มค่าและปลอดภัยที่สุดสำหรับทีมเว็บ",
  },

  "m03-l6": {
    whyItMattersTh:
      "ระบบ RAG จำนวนมากทำงานเร็วตอนทดสอบที่มีข้อมูล 1,000 แถว แต่พังสนิทเมื่อขึ้น Production เพราะติดเงื่อนไข WHERE แยกผู้เช่า (Tenant) จน Recall เหลือศูนย์ หรือเผลอทำข้อมูลลูกค้าข้ามบริษัทหลุดผ่าน Connection Pool",
    sections: [
      {
        headingTh: "1. Query Forensics ด้วย EXPLAIN (ANALYZE, BUFFERS) & Iterative Scan",
        bodyTh:
          "โดยปกติ HNSW จะเดินกราฟหาเพื่อนบ้านใกล้เคียง *ก่อน* แล้วค่อยกรอง WHERE หากลูกค้าหนึ่งรายมีเอกสารน้อย (Selective Filter) ผลลัพธ์อาจหลุดหายเกือบหมด (Issue #721) วิธีแก้คือเปิด SET LOCAL hnsw.iterative_scan = 'relaxed_order' และตรวจแผนการรันด้วย EXPLAIN (ANALYZE, BUFFERS) เพื่อยืนยันว่าไม่เกิด Planner Fallback ช้าลง 53 เท่า",
      },
      {
        headingTh: "2. ความปลอดภัย Multi-Tenant, OWASP LLM09 & Grounding Contracts",
        bodyTh:
          "กฎเหล็กคือ 'Relevance Is Not Authorization' — ห้ามใช้ System Prompt แยกสิทธิ์ลูกค้า ต้องบังคับระดับฐานข้อมูลด้วย FORCE ROW LEVEL SECURITY (ใช้ Role ที่ไม่ใช่ Superuser) + SET LOCAL app.tenant_id ภายใน BEGIN...COMMIT เท่านั้น",
        bulletsTh: [
          "OWASP LLM09:2026 (Vector & Embedding Weaknesses): เวกเตอร์ไม่ได้นิรนาม (Embedding Inversion สามารถย้อนกลับเป็นข้อความจริงได้ เข้าข่าย GDPR Art. 33) ห้ามคืนค่า Raw Similarity Score ออกไปที่ Public API",
          "Grounding Contracts: ติดรหัสอ้างอิงที่เซิร์ฟเวอร์สร้างเอง เช่น [C1], [C2] ให้ทุก Chunk และบังคับให้โมเดลตอบว่า 'ไม่มีข้อมูลในเอกสาร' (Calibrated Abstention) หากไม่มีหลักฐานรองรับ พร้อมตรวจด้วย Promptfoo RAG Eval",
        ],
      },
    ],
    codeExample: {
      titleTh: "รูปแบบ Transaction-Scoped RLS + Iterative Scan ที่ปลอดภัยบน Connection Pool",
      lang: "typescript",
      code: `await client.query("BEGIN");
// SET LOCAL ผูกกับ Transaction นี้เท่านั้น ป้องกัน Tenant รั่วข้าม Request ใน Pool
await client.query("SELECT set_config('app.tenant_id', $1, true)", [verifiedTenantId]);
await client.query("SET LOCAL hnsw.ef_search = 100");
await client.query("SET LOCAL hnsw.iterative_scan = 'relaxed_order'");
await client.query("SET LOCAL hnsw.max_scan_tuples = 40000");
// ... รัน SQL RRF Query ...
await client.query("COMMIT");`,
    },
    doListTh: [
      "รัน EXPLAIN (ANALYZE, BUFFERS) ตรวจทุกคิวรีที่มี WHERE ร่วมกับ HNSW",
      "ตรวจยืนยันรหัสอ้างอิง [C1] ฝั่งเซิร์ฟเวอร์ก่อนส่งคำตอบกลับไปแสดงผล (กัน Hallucinated Citations)",
    ],
    dontListTh: [
      "ห้ามเรียก SET LOCAL นอก Transaction BEGIN...COMMIT เพราะ PostgreSQL จะไม่ตั้งค่าให้เลยโดยไม่โยน Error",
      "ห้ามคืนค่า raw vector หรือ raw cosine score ผ่าน Public API",
    ],
    keyTakeawayTh:
      "RAG ระดับ Production ต้องยืนยัน Index Scan ด้วย EXPLAIN, แยก Tenant ด้วย FORCE RLS + SET LOCAL และบังคับ Grounding Contract [C1] เสมอ",
  },
};
