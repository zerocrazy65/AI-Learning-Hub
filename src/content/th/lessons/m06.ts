import type { LessonDeepDive } from "../types";

export const M06_LESSONS: Record<string, LessonDeepDive> = {
  "m06-l1": {
    whyItMattersTh:
      "LLM ถนัดภาษาแต่ไม่ถนัดคิดเลข — การปล่อยให้โมเดลคำนวณสถิติหรือยอดขายในใจมีความแม่นยำเพียง ~65% การบังคับให้โมเดลเขียนและรัน Python ใน Server Sandbox เปลี่ยนคำตอบจากการเดาให้เป็นความแม่นยำ 100%",
    sections: [
      {
        headingTh: "1. บังคับรันโค้ดแทนการคิดเลขในใจ",
        bodyTh:
          "ใช้ System Instructions ร่วมกับ tool_choice: 'required' เพื่อบังคับให้โมเดลส่งข้อมูลเข้า Python Sandbox ทุกครั้งที่มีการคำนวณตัวเลข สรุปยอด หรือหาเปอร์เซ็นไทล์ โดยไม่ต้องลุ้นว่าโมเดลจะเผลอคำนวณด้วย Token เอง",
      },
      {
        headingTh: "2. เปรียบเทียบ Server Code Sandboxes ปลายปี 2026",
        bodyTh:
          "แต่ละค่ายมีข้อจำกัดเรื่อง Timeout, RAM และความเป็นส่วนตัวต่างกันมาก:",
        bulletsTh: [
          "Gemini Code Execution: รัน Python เท่านั้น, Timeout 30s, ลองใหม่ได้ 5 รอบ, 37 ไลบรารี, เด่นเรื่อง Visual Crop-and-Zoom และฟรีค่า Sandbox ($0) แต่ Stateless ทุกรอบ",
          "Claude code_execution_20260521: คอนเทนเนอร์ Linux (1 vCPU / 5 GiB), รันได้ทั้ง Bash และ Persistent Python REPL ผ่าน container.id (90s/cell, ฟรี 1,550 ชม./เดือน จากนั้น $0.05/ชม.) — ข้อควรระวัง: เก็บไฟล์ 30 วัน จึงไม่รองรับ ZDR",
          "OpenAI Code Interpreter: เลือก RAM ได้ 1–64 GB (แก้ไม่ได้หลังสร้าง), หมดอายุเมื่อว่าง 20 นาที ($0.03–$1.92/20 นาที), รองรับ ZDR — กับดัก: Pandas อ่านไฟล์ CSV 50 MB ในกล่อง 1 GB จะโดน Linux OOM Kill ทันที ให้เลือก 4 GB ขึ้นไปสำหรับไฟล์ >25–30 MB",
        ],
      },
    ],
    codeExample: {
      titleTh: "System Instruction บังคับให้คำนวณผ่าน Sandbox เท่านั้น",
      lang: "typescript",
      code: `export const ANALYST_SYSTEM_PROMPT = [
  "คุณคือนักวิเคราะห์ข้อมูล ห้ามคำนวณตัวเลข ค่าเฉลี่ย หรือผลรวมในใจเด็ดขาด",
  "ทุกคำตอบที่มีตัวเลขต้องมาจากการรันโค้ด Python ใน Code Execution Sandbox เท่านั้น",
  "หากไฟล์ CSV ใหญ่กว่า 25MB ให้ใช้ DuckDB หรือ Polars แทน pandas.read_csv() เพื่อกัน OOM",
].join("\\n");`,
    },
    doListTh: [
      "บังคับใช้ Code Execution ผ่าน System Instruction / tool_choice ทุกงานวิเคราะห์ตัวเลข",
      "จัดสรร RAM อย่างน้อย 4 GB หากต้องใช้ Pandas อ่าน CSV ที่ใหญ่กว่า 25–30 MB",
    ],
    dontListTh: [
      "อย่าใช้ Claude Code Execution (เก็บไฟล์ 30 วัน) กับข้อมูลที่ติดข้อกำหนด Zero Data Retention (ZDR)",
      "อย่าปล่อยให้ LLM บวกเลขจากตารางขนาดใหญ่ด้วยข้อความเปล่าๆ",
    ],
    keyTakeawayTh:
      "เปลี่ยนความแม่นยำการคำนวณจาก ~65% เป็น 100% ด้วยการบังคับรันใน Sandbox และเลือกค่ายให้ตรงกับเงื่อนไข RAM, Persistence และ ZDR",
  },

  "m06-l2": {
    whyItMattersTh:
      "หลายองค์กรไม่สามารถอัปโหลดไฟล์ CSV ยอดขายหรือข้อมูลลูกค้าขึ้นเซิร์ฟเวอร์ภายนอกได้ DuckDB-Wasm 2.0 ช่วยให้รัน SQL ระดับคอลัมน์ความเร็วเกือบเทียบเท่า Native (70%–90%) ในเบราว์เซอร์ของผู้ใช้โดยตรง ส่งให้ LLM เห็นเฉพาะชื่อคอลัมน์และสถิติสรุปเท่านั้น",
    sections: [
      {
        headingTh: "1. สถาปัตยกรรม DuckDB-Wasm 2.0 ใน Web Worker + Apache Arrow",
        bodyTh:
          "DuckDB-Wasm 2.0 ยกเลิกชุดไฟล์เก่า (mvp/eh/coi) แล้วรวมเป็น 2 บันเดิลคือ base (ใช้ได้ทุกเบราว์เซอร์) และ threads (SIMD + ต้องมี Header COOP/COEP) ประมวลผลแบบ Vectorized ทีละ 2,048 ค่า และส่งผลลัพธ์ผ่าน Apache Arrow (conn.send()) โดยไม่ต้องแปลง JSON ให้ช้า",
        bulletsTh: [
          "Parquet ชนะ CSV ขาดลอย: จากเบนช์มาร์ก 11.2 ล้านแถว ZSTD Parquet มีขนาดเล็กกว่า CSV ถึง 6.8 เท่า และคิวรีเร็วกว่า 22–60 เท่า พร้อมอ่านแบบ Lazy Byte-Range ผ่าน BROWSER_FILEREADER",
          "OPFS Persistence (opfs://): เก็บฐานข้อมูลลงพื้นที่ไฟล์บนเบราว์เซอร์ได้ถาวร แต่ต้องสั่ง CHECKPOINT หลังเขียนข้อมูลก้อนใหญ่ (หรือตั้ง checkpoint_threshold = '0KB')",
          "คำเตือนเวอร์ชันสำคัญ: ห้ามใช้ @duckdb/duckdb-wasm รุ่น 1.33.1-dev57.0 เพราะมีบั๊ก OPFS ทำให้ข้อมูลที่เขียนหายเงียบๆ ให้ล็อกเวอร์ชัน 1.32.0 หรือ >=1.33.1-dev64.0 เท่านั้น",
        ],
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการสั่ง CHECKPOINT หลังนำเข้าข้อมูลลง opfs:// ใน DuckDB-Wasm",
      lang: "sql",
      code: `-- เปิดฐานข้อมูลแบบถาวรบน Origin Private File System (OPFS)
ATTACH 'opfs://local_analytics.db' AS local_db;
CREATE OR REPLACE TABLE local_db.sales AS
  SELECT * FROM read_parquet('sales_2026.parquet');

-- บังคับ Flush WAL ลงดิสก์ OPFS ป้องกันข้อมูลหายเมื่อผู้ใช้ปิดแท็บ
CHECKPOINT local_db;`,
    },
    doListTh: [
      "รัน DuckDB-Wasm ภายใน Web Worker เพื่อไม่ให้หน้า UI ค้าง และ Self-host แพ็กเกจจาก npm แทน CDN",
      "ล็อก @duckdb/duckdb-wasm ที่ 1.32.0 หรือ >=1.33.1-dev64.0 และสั่ง CHECKPOINT หลัง Bulk Write",
    ],
    dontListTh: [
      "ห้ามใช้รุ่น 1.33.1-dev57.0 (บั๊กเขียนข้อมูล OPFS หาย)",
      "อย่าส่งแถวข้อมูลดิบทั้งหมดจากไฟล์ผู้ใช้ขึ้นไปให้ LLM ให้ส่งเฉพาะ Schema และค่าสถิติ (Quantiles/Sample)",
    ],
    keyTakeawayTh:
      "DuckDB-Wasm 2.0 + Parquet + OPFS ทำให้ทำ AI Data Analytics แบบ Privacy-First ในเบราว์เซอร์ได้เร็วระดับล้านแถวโดยไม่ต้องส่งข้อมูลดิบขึ้นคลาวด์",
  },

  "m06-l3": {
    whyItMattersTh:
      "แม้ DuckDB จะรันบนเครื่องผู้ใช้หรือใน Node.js แต่มีช่องโหว่ 3 จุดที่นักพัฒนาเว็บมองข้ามบ่อยที่สุด: เพดาน RAM 32-bit Wasm, การฉีดสูตร Excel (CSV Formula Injection) และความเข้าใจผิดว่า Client SQL ใช้กั้นสิทธิ์ข้อมูลได้",
    sections: [
      {
        headingTh: "1. ข้อจำกัด 32-bit Wasm & กฎเหล็ก Embedded DuckDB Lockdown",
        bodyTh:
          "WebAssembly แบบ 32-bit มีเพดานหน่วยความจำจริงที่ใช้งานได้ราว ~2 GB (ทฤษฎี 4 GB) และจะไม่คืนหน่วยความจำจนกว่าจะ Terminate Web Worker ทิ้ง และจำไว้ว่าผู้ใช้เปิด DevTools แก้โค้ดฝั่ง Client ได้เสมอ ดังนั้น Client SQL จึงห้ามใช้เป็นด่านกั้นสิทธิ์ข้อมูล (Authorization Boundary)",
        bulletsTh: [
          "ลำดับการล็อก Embedded DuckDB ฝั่งเซิร์ฟเวอร์: ปิด autoload_known_extensions=false → ปิด allow_community_extensions=false → ปิด enable_external_access=false → จำกัด memory/threads → ปิดท้ายด้วย SET lock_configuration = true",
        ],
      },
      {
        headingTh: "2. ป้องกัน OWASP CWE-1236 (CSV Formula Injection) & Safe Charting",
        bodyTh:
          "เมื่อแอปให้ผู้ใช้ Export ผลลัพธ์เป็น CSV หากเซลล์ขึ้นต้นด้วย =, +, -, @, \\t, \\r, \\n หรือเครื่องหมาย Full-width Unicode (＝, ＋, －, ＠) โปรแกรม Excel อาจรันสูตรอันตรายได้! ข้อควรระวัง: การเติม Single Quote (') นำหน้าอาจหลุดเมื่อผู้ใช้กด Save ซ้ำใน Excel ต้องเขียน Automated Test ตรวจตอนเปิด-เซฟซ้ำเสมอ ส่วนการวาดกราฟให้ AI คืนเป็น Declarative JSON ที่ตรวจด้วย Zod แล้วส่งเข้า Recharts 3.x (งานทั่วไป) หรือ Apache ECharts (ข้อมูล >100K จุด) ห้าม eval โค้ด JSX ที่ AI สร้างสด",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างฟังก์ชันป้องกัน OWASP CWE-1236 สำหรับ Export CSV",
      lang: "typescript",
      code: `const DANGEROUS_PREFIX = /^[=+\\-@\\t\\r\\n＝＋－＠]/;

export function sanitizeCsvCell(value: unknown): string {
  const raw = String(value ?? "");
  // ป้องกัน Formula Injection (CWE-1236) โดยเติม Tab นำหน้าเมื่อขึ้นต้นด้วยอักขระสูตร
  const safe = DANGEROUS_PREFIX.test(raw) ? \`\\t\${raw}\` : raw;
  return \`"\${safe.replace(/"/g, '""')}"\`;
}`,
    },
    doListTh: [
      "ล็อก Embedded DuckDB ตามลำดับและปิดท้ายด้วย SET lock_configuration = true",
      "ตรวจสอบ Declarative Chart Spec ด้วย Zod แล้วเรนเดอร์ผ่าน Recharts/ECharts แทนการรันโค้ด JS สด",
    ],
    dontListTh: [
      "ห้ามใช้ Client-side DuckDB-Wasm เป็นด่านตรวจสอบสิทธิ์การเข้าถึงข้อมูล",
      "ห้าม Export CSV จากข้อมูลผู้ใช้หรือข้อความ AI โดยไม่ผ่านการป้องกัน CWE-1236",
    ],
    keyTakeawayTh:
      "ป้องกันข้อมูลฝั่ง Analytics ให้ครบ 3 ชั้น: ล็อก Embedded DuckDB, กัน CSV Formula Injection (CWE-1236) และเรนเดอร์กราฟจาก Zod JSON เท่านั้น",
  },

  "m06-l4": {
    whyItMattersTh:
      "หลายคนลองให้ AI เขียน SQL บนตารางตัวอย่าง 3 ตารางแล้วเห็นว่าแม่น 90% แต่พอเอาไปต่อกับฐานข้อมูลจริงของบริษัทกลับตอบผิดเกือบหมด นี่คือปรากฏการณ์ 'Text-to-SQL Accuracy Cliff' ที่งานวิจัย Spider 2.0 และ CIDR 2026 พิสูจน์ไว้ชัดเจน",
    sections: [
      {
        headingTh: "1. ความจริงจาก Spider 2.0 & รายงานตรวจสอบ CIDR ม.ค. 2026",
        bodyTh:
          "บนฐานข้อมูลองค์กรจริงที่มีหลายร้อยคอลัมน์ (Spider 2.0) ความแม่นยำของโมเดลแบบไม่ช่วยจัดบริบทร่วงจาก 86%–91% เหลือแค่ 10%–21% แต่เมื่อใช้ Agentic Scaffold + Semantic Context ที่ดีในปี 2026 ความแม่นยำฟื้นกลับมาได้ที่ 76.2%–96.7%",
        bulletsTh: [
          "รายงาน CIDR ม.ค. 2026 พบว่าชุดเฉลยมาตรฐานสาธารณะเองก็มีข้อบกพร่องสูง (52.8% ใน BIRD Mini-Dev และ 62.8%–66.1% ใน Spider 2.0-Snow) ดังนั้นทีมต้องสร้างชุดทดสอบ Golden-SQL ของบริษัทเองแทนการเชื่อคะแนน Benchmark สาธารณะ",
          "4 สาเหตุหลักที่ SQL พังในองค์กร: ชื่อคอลัมน์กำกวม, การ Join ผิดระดับจนยอดคูณเบิ้ล (Grain Fan-out), สูตร KPI ที่ไม่ได้จดบันทึก (เช่น Active User นับยังไง) และปฏิทินปีงบประมาณ (Fiscal Calendar)",
        ],
      },
      {
        headingTh: "2. 4-Stage Governed Text-to-SQL Pipeline",
        bodyTh:
          "แทนที่จะส่งทั้ง Schema 200 ตารางให้ LLM ทีเดียว ให้แบ่งเป็น 4 ขั้น: (1) Schema Linking & Pruning คัดเฉพาะ Curated Views ที่เกี่ยวข้อง → (2) SQL Generation พร้อม Business Glossary และตัวอย่าง Golden-SQL → (3) Pre-Execution AST Gate + Bounded Repair ไม่เกิน 2 รอบ → (4) Output Transparency แสดง SQL ที่รันจริงให้ผู้ใช้ตรวจสอบได้เสมอ",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการส่ง Curated Semantic Context + Golden-SQL ให้ LLM",
      lang: "markdown",
      code: `## Allowed Curated Views
- \`v_monthly_net_revenue(month_start, tenant_id, net_rev_thb)\`
  * กฎธุรกิจ: นับเฉพาะใบเสร็จ status = 'paid' และหักยอด refund แล้ว (ห้าม join ตาราง raw_orders เอง)
  * ปีงบประมาณ: เริ่มต้นวันที่ 1 ตุลาคมของทุกปี

## Golden-SQL Example
Q: ยอดขายสุทธิไตรมาสล่าสุดแยกตามเดือน
SQL: SELECT month_start, SUM(net_rev_thb) AS total_rev FROM v_monthly_net_revenue GROUP BY 1 ORDER BY 1 DESC LIMIT 3;`,
    },
    doListTh: [
      "สร้าง Curated Views ที่ Join ตารางซับซ้อนไว้ให้เรียบร้อยแล้วแทนที่จะให้ LLM คิด Join เองจากตารางดิบ",
      "ประเมินความแม่นยำด้วยชุด Golden-SQL ขององค์กรเอง 20–50 ข้อ",
    ],
    dontListTh: [
      "อย่าเท Schema 200 ตารางลง Prompt ทีเดียวโดยไม่ทำ Schema Pruning",
      "อย่าซ่อนคำสั่ง SQL ที่ AI รันไว้หลังบ้าน ต้องแสดงให้ผู้ใช้ตรวจความโปร่งใสได้เสมอ",
    ],
    keyTakeawayTh:
      "Text-to-SQL จะแม่นระดับ Production ได้ก็ต่อเมื่อสร้าง Curated Views + Business Glossary + Golden-SQL และประเมินด้วยชุดข้อมูลขององค์กรเอง",
  },

  "m06-l5": {
    whyItMattersTh:
      "การปล่อยให้ LLM สร้าง SQL มารันบนฐานข้อมูลจริงคือความเสี่ยงระดับวิกฤต หากใช้แค่ Regex กรองคำว่า DROP หรือ DELETE แฮกเกอร์หรือ Prompt Injection สามารถเลี่ยงผ่านได้ง่ายๆ ด้วย Comment หรือ Nested CTE บทนี้วางเกราะป้องกัน 7 ชั้นแบบ Zero-Trust",
    sections: [
      {
        headingTh: "1. สถาปัตยกรรม 7-Layer Zero-Trust Warehouse",
        bodyTh:
          "ป้องกันหลายชั้นซ้อนกันเพื่อให้ต่อให้ชั้นใดชั้นหนึ่งหลุด ระบบก็ยังปลอดภัย:",
        bulletsTh: [
          "ชั้น 1–2: ต่อเข้า Read-Only Replica เท่านั้น ด้วย Role สิทธิ์น้อยที่สุด (ai_analyst) ที่เห็นเฉพาะ Curated Views",
          "ชั้น 3 (Multi-Tenant Isolation): สร้าง View บน PostgreSQL 15+ ด้วย WITH (security_invoker = true) + FORCE ROW LEVEL SECURITY + SET LOCAL app.tenant_id = $1 ใน Transaction (ห้ามใช้ Materialized View เพราะไม่รองรับ RLS)",
          "ชั้น 4 (Authoritative AST Gate): ตรวจโครงสร้าง SQL ด้วย C-Parser แท้ๆ อย่าง libpg-query (PostgreSQL) หรือ json_serialize_sql (DuckDB) บังคับว่าต้องเป็น Single SELECT จาก View ใน Allowlist เท่านั้น — งานวิจัยชี้ว่า Regex จับ DDL/DML ได้แค่ 80% และ Path Traversal แค่ 50% ส่วน AST จับได้ 100%",
          "ชั้น 5–7: บังคับ statement_timeout (เช่น 5 วินาที), ตัดคอลัมน์ข้อความอิสระ (Free-text notes) ออกเพื่อกัน Indirect Prompt Injection และบันทึก Audit Log แบบแก้ไขไม่ได้",
        ],
      },
      {
        headingTh: "2. DuckDB 2.0 → PostgreSQL Bridge",
        bodyTh:
          "DuckDB 2.0 สามารถต่ออ่านข้อมูลจาก PostgreSQL ผ่าน ATTACH '' AS pg_reporting (TYPE postgres, READ_ONLY) พร้อม Filter Pushdown ได้ แต่ต้องบล็อกฟังก์ชัน postgres_execute เสมอเพื่อกันการยิงคำสั่งเขียนข้อมูลทะลุเข้าไป",
      },
    ],
    codeExample: {
      titleTh: "SQL สร้าง Curated View ที่เคารพ Row-Level Security ของผู้ใช้จริง (PG 15+)",
      lang: "sql",
      code: `-- สำคัญ: ต้องระบุ security_invoker = true มิฉะนั้น View จะรันด้วยสิทธิ์เจ้าของ View และข้าม RLS!
CREATE VIEW v_tenant_sales
WITH (security_invoker = true) AS
SELECT date_trunc('month', created_at) AS month_start, amount_thb
FROM orders
WHERE status = 'paid';

GRANT SELECT ON v_tenant_sales TO ai_analyst;
ALTER ROLE ai_analyst SET statement_timeout = '5s';`,
    },
    doListTh: [
      "ใช้ AST Parser แท้ (libpg-query / json_serialize_sql) ตรวจว่าเป็น Single SELECT จาก Allowlist เสมอ",
      "ระบุ WITH (security_invoker = true) บนทุก PostgreSQL View ที่เปิดให้ AI คิวรี",
    ],
    dontListTh: [
      "ห้ามใช้ Regex Blocklist หรือ Generic Multi-Dialect Parser เป็นด่านความปลอดภัย SQL",
      "ห้ามให้ ai_analyst เข้าถึงคอลัมน์ข้อความอิสระที่มีโอกาสถูกแอบซ่อน Prompt Injection",
    ],
    keyTakeawayTh:
      "Text-to-SQL ที่ปลอดภัยต้องบังคับ 7 ชั้น: Read Replica, security_invoker Views, SET LOCAL RLS, AST Parser แท้, Timeout 5 วินาที และ Audit Log",
  },
};
