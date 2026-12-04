import type { ModuleContent } from "../types";

export const module06: ModuleContent = {
  slug: "06-ai-data-analysis",
  code: "M06",
  canonicalNumber: 6,
  sequencePosition: 5,
  phase: 2,
  phaseLabelTh: "เฟส 2 · แทร็กประยุกต์เฉพาะทาง (แทร็ก B — Data & Text-to-SQL)",
  accent: "amber",
  heroImage: "/images/phase-2-applied.jpg",
  titleTh: "การวิเคราะห์ข้อมูลด้วย AI, DuckDB-Wasm และ Zero-Trust Text-to-SQL",
  titleEn: "AI Data Analysis",
  subtitleTh:
    "บังคับคำนวณเลขแบบ Deterministic ใน Python Sandbox, วิเคราะห์ข้อมูลส่วนตัวบนเบราว์เซอร์ด้วย DuckDB-Wasm 2.0 + OPFS และป้องกันฐานข้อมูล 7 ชั้นด้วย AST SQL Validation",
  hours: 16,
  estimatedReadMin: 11,
  readingGuide: {
    whoShouldReadTh: "สำคัญมากสำหรับ Backend / Full-Stack Engineer ที่ต้องทำฟีเจอร์ 'ถามข้อมูลด้วยภาษาธรรมชาติ' หรือ Dashboard วิเคราะห์ไฟล์ CSV/Parquet อย่างปลอดภัย",
    focusPointsTh: [
      "ทำไมห้ามให้ LLM คิดเลขในใจ (~65% accuracy) และวิธีบังคับรัน Python ผ่าน System Instructions",
      "DuckDB-Wasm 2.0 ใน Web Worker + OPFS ที่เก็บข้อมูลดิบไว้บนเครื่องผู้ใช้ 100%",
      "เกราะป้องกันฐานข้อมูล 7 ชั้น (Read Replica, Curated Views, PG 15+ security_invoker RLS, AST Parser แทน Regex และ CWE-1236)",
    ],
    skippableTh: "ถ้าทำเฉพาะ Warehouse Text-to-SQL ฝั่งเซิร์ฟเวอร์ สามารถอ่านบท 6.2 (DuckDB-Wasm) เป็นความรู้เสริมแล้วเจาะลึกบท 6.4–6.5 ได้เลย",
  },
  tocGuide: [
    { id: "scope", titleTh: "ขอบเขตและเป้าหมาย", guideTh: "3 เสาหลัก: Server Sandbox · Browser DuckDB · Zero-Trust SQL" },
    { id: "lessons", titleTh: "โครงสร้าง 5 บทเรียนย่อย", guideTh: "Sandbox → DuckDB-Wasm → Hardening → Accuracy Cliff → 7-Layer Guard" },
    { id: "architecture", titleTh: "4-Stage Text-to-SQL Pipeline & 5 กับดัก", guideTh: "ระวัง Pandas OOM, บั๊ก OPFS 1.33.1-dev57 และ Regex หลุด" },
    { id: "comparison", titleTh: "เปรียบเทียบ Sandbox, Parser & Charting", guideTh: "เทียบราคา Gemini/Claude/OpenAI/E2B/Modal และ libpg-query" },
    { id: "security", titleTh: "ความปลอดภัยฐานข้อมูล & CWE-1236", guideTh: "วิธีกัน Excel Formula Injection และ Prompt-to-SQL Injection" },
    { id: "project", titleTh: "แบบฝึกหัด & Milestone 4B", guideTh: "สร้าง Privacy-First Browser & Warehouse Data Studio" },
    { id: "gaps", titleTh: "ช่องว่างที่ต้องตรวจเพิ่ม & แหล่งอ้างอิง", guideTh: "Timeout ที่ไม่ระบุใน Docs และข้อจำกัด 32-bit Wasm" },
  ],
  prerequisitesTh: [
    "จบ Module 01 (Zod Structured Outputs) และ Module 03 (PostgreSQL/SQL)",
    "เขียน React/TypeScript และเข้าใจ Web Workers พื้นฐาน",
    "เบราว์เซอร์ที่รองรับ WebAssembly/OPFS และ PostgreSQL Read-Only Instance",
  ],
  stackTags: ["Gemini/Claude/OpenAI Sandboxes", "DuckDB-Wasm 2.0", "OPFS & Apache Arrow", "PG 15+ security_invoker RLS", "libpg-query / json_serialize_sql", "Recharts / ECharts"],
  inScopeTh: [
    "Server-Side Code Execution (Gemini 30s, Claude code_execution_20260521 90s, OpenAI 1–64 GB, E2B/Modal)",
    "Browser-Native SQL ด้วย DuckDB-Wasm 2.0 (base/threads), Web Worker, Parquet vs. CSV, Apache Arrow และ opfs://",
    "การล็อกความปลอดภัย Embedded DuckDB, OWASP CWE-1236 CSV Injection และ Declarative Charting (Zod → Recharts/ECharts)",
    "Spider 2.0 / CIDR 2026 Benchmark Reality, 4-Stage Text-to-SQL, เกราะป้องกัน 7 ชั้น และ DuckDB-Postgres ATTACH Bridge",
  ],
  deferredTh: [
    "Vector Embeddings & Document RAG → Module 03 (ไม่มี Prerequisite ย้อนไป M5)",
    "ToolLoopAgent, Generative UI Streaming และ MCP Server → Module 07",
    "Promptfoo CI, AI Gateways และ OWASP Red Teaming → Module 08",
  ],
  lessons: [
    {
      id: "m06-l1",
      code: "6.1",
      titleTh: "Sandboxed Server-Side Code Execution APIs",
      hours: 3.0,
      summaryTh: "บังคับให้ LLM รันโค้ด Python แทนการเดาตัวเลข พร้อมเทียบข้อจำกัดและราคา Sandbox แต่ละค่าย",
      keyConcepts: ["Mental Math ~65% vs. Python 100%", "บังคับใน System Instructions (tool_choice: 'required')", "Gemini Visual Crop-and-Zoom ($0 Tool Fee)", "Claude REPL (ไม่รองรับ ZDR) vs. OpenAI (1–64 GB RAM + ZDR)"],
    },
    {
      id: "m06-l2",
      code: "6.2",
      titleTh: "Browser-Native SQL ด้วย DuckDB-Wasm 2.0 & OPFS",
      hours: 3.5,
      summaryTh: "ประมวลผล CSV/Parquet ขนาดใหญ่บนเบราว์เซอร์โดยไม่ต้องอัปโหลดข้อมูลดิบขึ้นเซิร์ฟเวอร์",
      keyConcepts: ["base & threads (SIMD + COOP/COEP) แทน mvp/eh/coi", "Web Worker + BROWSER_FILEREADER Lazy Streaming", "ZSTD Parquet เล็กกว่า 6.8× และเร็วกว่า CSV 22×–60×", "opfs:// Persistence + Explicit CHECKPOINT"],
    },
    {
      id: "m06-l3",
      code: "6.3",
      titleTh: "ล็อกความปลอดภัย DuckDB & ป้องกัน CSV Injection (CWE-1236)",
      hours: 2.5,
      summaryTh: "รู้ขอบเขต Trust Boundary ของเบราว์เซอร์, ลำดับการล็อก Embedded DuckDB และทำกราฟ React แบบปลอดภัย",
      keyConcepts: ["Browser SQL ≠ Access Control (เปิดดูใน DevTools ได้)", "SET lock_configuration = true (ปิด External Access)", "OWASP CWE-1236 สูตร Excel (=, +, -, @, Full-Width)", "Zod Declarative Chart JSON → Recharts / ECharts"],
    },
    {
      id: "m06-l4",
      code: "6.4",
      titleTh: "Text-to-SQL Accuracy Cliff & Semantic Context",
      hours: 3.0,
      summaryTh: "เข้าใจว่าทำไมคะแนน Spider 1.0 หลอกตา และออกแบบ 4-Stage Pipeline คู่กับ Golden-SQL ภายในองค์กร",
      keyConcepts: ["Spider 2.0 Cliff (o1-preview 91.2% → 21.3%)", "CIDR ม.ค. 2026: 52.8% BIRD & 62–66% Spider 2.0 มีป้ายผิด", "4 สาเหตุหลักในองค์กร (Join Fan-out, Fiscal Calendar)", "4-Stage Pipeline + Curated Views & Glossary"],
    },
    {
      id: "m06-l5",
      code: "6.5",
      titleTh: "เกราะป้องกัน 7 ชั้น, AST SQL Validation & Postgres Bridge",
      hours: 4.0,
      summaryTh: "สร้างระบบ Text-to-SQL ระดับ Zero-Trust ที่กัน DDL/DML ได้ 100% และเชื่อม DuckDB กับ Postgres",
      keyConcepts: ["Read Replica + Role ai_analyst + statement_timeout", "PG 15+ WITH (security_invoker = true) + FORCE RLS", "AST Parser (json_serialize_sql / libpg-query) แทน Regex", "DuckDB ATTACH (TYPE postgres, READ_ONLY) + CONNECT"],
    },
  ],
  architectureTitleTh: "สถาปัตยกรรม 4-Stage Text-to-SQL & เกราะป้องกัน 7 ชั้น",
  architectureFlow: `[คำถามภาษาธรรมชาติ (Untrusted)]
   ──► Stage 1: Schema Linking & Pruning (เลือกเฉพาะ Curated Views ที่เกี่ยวข้อง)
   ──► Stage 2: Governed SQL Generation (Curated Views + Glossary + Golden-SQL)
   ──► Stage 3: Pre-Execution AST Gate (Single SELECT + View Allowlist; ซ่อมได้ ≤2 รอบ)
   ──► Execute: Mode A (Browser DuckDB-Wasm Worker + OPFS — ไม่ส่งแถวข้อมูลขึ้น Server)
            OR  Mode B (PG 15+ Read Replica: ai_analyst, security_invoker, SET LOCAL RLS, 5s timeout)
   ──► Stage 4: Output Transparency (แสดง SQL + Views, Zod → Recharts/ECharts, CWE-1236 CSV)`,
  traps: [
    {
      titleTh: "กับดัก 1 · Pandas กินแรมระเบิด (OOM) ใน Container 1 GB",
      detailTh: "ไฟล์ CSV แน่นๆ แค่ ~50 MB เมื่อโหลดผ่าน pandas.read_csv() จะขยายตัวจนโดน Linux OOM Killer ฆ่า ให้ขอ memory_limit: '4g' สำหรับไฟล์ใหญ่กว่า 25–30 MB",
    },
    {
      titleTh: "กับดัก 2 · บั๊กข้อมูลหายใน @duckdb/duckdb-wasm@1.33.1-dev57.0",
      detailTh: "รุ่น dev57.0 มีบั๊ก path canonicalization ทำให้การเขียนลง opfs:// หายเงียบๆ ให้ Pin รุ่น 1.32.0 หรือ >=1.33.1-dev64.0 และสั่ง CHECKPOINT หลังเขียนข้อมูลเสมอ",
    },
    {
      titleTh: "กับดัก 3 · ใช้ Regex Blocklist กัน SQL Injection (หลุด 20%–50%)",
      detailTh: "กรณีศึกษาชี้ว่า Regex กัน DDL/DML ได้แค่ 80% และ Path Traversal 50% เพราะโดนหลบด้วย Comment/CTE ต้องใช้ AST Parser (json_serialize_sql / libpg-query) ที่กันได้ 100%",
    },
    {
      titleTh: "กับดัก 4 · SET app.tenant_id ระดับ Session รั่วข้าม Connection Pool",
      detailTh: "ต้องครอบด้วย Transaction (BEGIN ... COMMIT) และใช้ SET LOCAL app.tenant_id = $1 เสมอ (หากเรียก SET LOCAL นอก Transaction จะไม่ Error แต่ไม่มีผลใดๆ!)",
    },
    {
      titleTh: "กับดัก 5 · เติมเครื่องหมาย ' หน้าเซลล์ CSV หลุดได้เมื่อเปิดเซฟซ้ำใน Excel",
      detailTh: "OWASP CWE-1236 เตือนว่า Single-Quote อาจหลุดหลังผู้ใช้ Save & Re-open ใน Excel ต้องเทสต์รอบ Save/Re-open อัตโนมัติ (เช่น ใช้ '\\t=1+1' ในเคสที่ยอมรับการเปลี่ยนสตริงได้)",
    },
  ],
  comparison: {
    titleTh: "เปรียบเทียบ Sandbox, AST Parser และไลบรารีกราฟ",
    headers: ["หมวดหมู่", "ตัวเลือกหลัก & ราคาอ้างอิง", "ข้อจำกัดสำคัญ"],
    rows: [
      ["Server Sandboxes", "Gemini (30s, $0 Tool Fee) · Claude (90s, ฟรี 1,550 ชม./ด. จากนั้น $0.05/ชม.) · OpenAI ($0.03–$1.92/20 นาที)", "Claude เก็บ Container 30 วัน (ไม่ผ่าน ZDR) · E2B ($0.1656/ชม.) · Modal (~$0.238/ชม. CPU, ~$3.95/ชม. H100)"],
      ["DuckDB-Wasm 2.0", "วิเคราะห์ไฟล์ 100–300 MB บนเบราว์เซอร์แบบ Zero-Upload", "32-bit Wasm จำกัด ~2 GB Heap; Self-host npm แทน CDN (ไม่มี SRI Hash ทางการ)"],
      ["AST SQL Parser", "libpg-query (PG C-Parser แท้) · json_serialize_sql (DuckDB แท้)", "ห้ามใช้ Multi-Dialect Parser (node-sql-parser) ในด่านความปลอดภัย"],
      ["Declarative Charts", "Recharts 3.x (SVG สำหรับ Dashboard ทั่วไป) · Apache ECharts (Canvas 100K+ จุด)", "ห้ามให้ LLM สร้างโค้ด JSX/JS สด ให้คืนเฉพาะ JSON ที่ผ่าน Zod"],
    ],
  },
  securityAndCaveatsTh: [
    "OWASP LLM01/LLM10: ตัดคอลัมน์ข้อความอิสระ (เช่น Ticket Notes) ออกจาก Analytical Views เพื่อกัน Indirect Prompt-to-SQL Injection และบล็อกคำสั่ง postgres_execute บน DuckDB Bridge",
    "DuckDB 2.0 ไม่มี SRI Hash ทางการสำหรับ CDN — ให้ Self-Host แพ็กเกจ @duckdb/duckdb-wasm จาก npm ใน Next.js/Vite แทน",
    "ความต่างเลขเวอร์ชัน: 'DuckDB-Wasm 2.0' คือชุด Bundle ใหม่ (base/threads) ของ DuckDB 2.0 แต่เลขเวอร์ชันบน npm ยังเป็น 1.32.0 / 1.33.1-dev64.0+",
  ],
  drillsTh: [
    "บังคับ Gemini/Claude คำนวณสถิติผ่าน Python Sandbox แทนการตอบเลขด้วยข้อความ",
    "รัน DuckDB-Wasm 2.0 ใน Web Worker ส่ง Apache Arrow พร้อมทดสอบกู้ตารางจาก opfs:// หลังปิดแท็บ",
    "เขียน AST Validator ด้วย libpg-query บล็อกคำสั่ง Multi-statement และ DDL/DML",
    "ทดสอบการแยกสิทธิ์ SET LOCAL RLS ข้าม Pooled Connection บน PostgreSQL 15+",
  ],
  milestone: {
    id: "milestone-4b",
    code: "Milestone 4B",
    titleTh: "Privacy-First Browser & Warehouse Data Studio",
    deliverableTh:
      "เว็บ React วิเคราะห์ข้อมูล 2 โหมด: โหมด Local Browser (อัปโหลด CSV/Parquet เข้า DuckDB-Wasm + OPFS ส่งเฉพาะ Schema ให้ LLM) และโหมด Connected Warehouse (ยิง PG 15+ Read-Only Views ผ่าน AST Gate, 5s Timeout, SQL Drawer, Zod Charts และ CWE-1236 CSV Export)",
    passRubricTh: "AST บล็อก DDL/DML ได้ 100%, แสดง SQL ที่รันจริง และ Sanitize CSV ส่งออกครบ",
    distinctionRubricTh: "DuckDB รันใน Web Worker + OPFS พร้อม CHECKPOINT, ยืนยัน FORCE RLS + SET LOCAL และวาดกราฟจาก Zod JSON",
  },
  openGapsTh: [
    "OpenAI Code Interpreter ไม่ระบุตัวเลข Per-script Timeout และรายการแพ็กเกจ Python ทั้งหมดใน Docs ทางการ (ราคาอ้างอิงจากประกาศ Community 31 มี.ค. 2026)",
    "Anthropic ไม่ระบุเพดาน Cumulative Timeout รวมของการเรียก REPL หลายขั้นก่อนเกิด execution_time_exceeded",
    "ยังไม่มีงานวิจัยอิสระเปรียบเทียบ Compiled Semantic Layers (dbt MetricFlow/Cube) กับ Curated Views + Markdown Glossary",
    "WebAssembly memory64 ยังรอการรองรับครบทุกเบราว์เซอร์ และต้องออกแบบ Error Sanitization ตอนส่ง SQL Error กลับให้ LLM ซ่อม Query",
  ],
  references: [
    { label: "Google AI Studio — Code Execution", url: "https://aistudio.google.com/docs/code-execution", groupTh: "Sandboxes" },
    { label: "Anthropic — Code Execution Tool (20260521)", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool", groupTh: "Sandboxes" },
    { label: "DuckDB 2.0 — Wasm Instantiation & OPFS", url: "https://duckdb.org/2026/09/18/opfs-wasm", groupTh: "DuckDB-Wasm" },
    { label: "DuckDB 2.0 — json_serialize_sql & Postgres Extension", url: "https://duckdb.org/docs/2.0/core_extensions/postgres/overview", groupTh: "DuckDB" },
    { label: "OWASP — Testing for CSV Injection (CWE-1236)", url: "https://wstg.owasp.org/latest/4-Web_Application_Security_Testing/07-Injection/21-CSV_Injection/", groupTh: "Security" },
    { label: "Supabase/PostgreSQL — RLS & security_invoker", url: "https://supabase.com/docs/guides/database/postgres/row-level-security", groupTh: "PostgreSQL" },
    { label: "sqllens — SQL Parser Landscape", url: "https://github.com/NiclasOlofsson/sqllens/blob/master/docs/sql-parser-landscape.md", groupTh: "Parsers" },
  ],
};
