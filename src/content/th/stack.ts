export const STACK_LOCK_ITEMS = [
  {
    layerTh: "Runtime & ภาษาหลัก",
    standard: "TypeScript · Node.js 22+ (ESM) · React / Next.js App Router · Zod",
    noteTh: "ยึด TypeScript เป็นแกนหลักทุกโมดูล ใช้ Python เฉพาะใน Sandbox วิเคราะห์ข้อมูล (M6) หรือเครื่องมือ Eval",
  },
  {
    layerTh: "Multi-Provider AI SDK",
    standard: "Vercel AI SDK v7 (ai v7.x)",
    noteTh:
      "ใช้ API รุ่น v7 เป็นมาตรฐานหลัก: Output.object(), toolApproval, isStepCount(n), instructions, isToolUIPart(), WorkflowAgent (มีตารางเทียบ v6 ไว้ให้)",
  },
  {
    layerTh: "Google SDK",
    standard: "@google/genai (v3.x)",
    noteTh: "ห้ามใช้ @google/generative-ai ที่เลิกซัพพอร์ตตั้งแต่ 30 พ.ย. 2025 ตรวจสอบสถานะ Interactions API ก่อนขึ้น Lab",
  },
  {
    layerTh: "OpenAI & Anthropic SDK",
    standard: "openai v7.x (Responses API) · @anthropic-ai/sdk (Messages API)",
    noteTh: "ใช้ Responses API แทน Chat Completions สำหรับงาน Agent และใช้ explicit cache_control + adaptive thinking บน Claude",
  },
  {
    layerTh: "Database & Vector Engine",
    standard: "PostgreSQL 17+ · pgvector 0.8.4+ (แนะนำ 0.8.7)",
    noteTh: "ใช้ halfvec (FP16 สูงสุด 4,000d) + tsvector GIN + SQL RRF (k=60) + FORCE ROW LEVEL SECURITY + PG 15+ security_invoker views",
  },
  {
    layerTh: "In-Browser Analytics",
    standard: "DuckDB-Wasm 2.0 (@duckdb/duckdb-wasm 1.32.0 หรือ >=1.33.1-dev64.0)",
    noteTh: "หลีกเลี่ยง 1.33.1-dev57.0 (บั๊ก OPFS เขียนข้อมูลหาย) และ Self-host แพ็กเกจจาก npm แทนการรอ SRI Hash จาก CDN",
  },
  {
    layerTh: "Protocol มาตรฐาน",
    standard: "Model Context Protocol (MCP) 2026-07-28 (Stateless Streamable HTTP)",
    noteTh: "เลิกใช้ Mcp-Session-Id และ HTTP+SSE เปลี่ยนมาใช้ server/discover, _meta, SEP-2567 state handles และ OAuth RFC 9207 + CIMD",
  },
  {
    layerTh: "Evaluation & Observability",
    standard: "Promptfoo (CI) · OpenTelemetry GenAI SemConv (weaver) · Langfuse",
    noteTh: "แทนที่ Console Workbench ของ Anthropic (ปิด ส.ค. 2026) และ OpenAI Hosted Evals (ปิด 30 พ.ย. 2026)",
  },
];

export const AI_SDK_MIGRATION = [
  { featureTh: "Structured Streaming", v6: "streamObject() / generateObject()", v7: "streamText({ output: Output.object({ schema }) })" },
  { featureTh: "Human-in-the-Loop Gate", v6: "needsApproval: true (ราย Tool)", v7: "toolApproval (รวมศูนย์ระดับ Loop)" },
  { featureTh: "จำกัดจำนวนรอบ Agent", v6: "stopWhen: stepCountIs(n)", v7: "stopWhen: isStepCount(n)" },
  { featureTh: "ฟิลด์ System Prompt", v6: "system", v7: "instructions" },
  { featureTh: "Type Guard ของ UI Part", v6: "isToolOrDynamicToolUIPart()", v7: "isToolUIPart()" },
  { featureTh: "Durable Agent Runtime", v6: "DurableAgent", v7: "WorkflowAgent ('use workflow')" },
];

export const OWASP_LLM_2026 = [
  { id: "LLM01", name: "Prompt Injection", module: "M1 · M3 · M4 · M6 · M8", descTh: "การแทรกคำสั่งปลอมทั้งทางตรงและผ่านเอกสาร RAG / ฐานข้อมูล" },
  { id: "LLM02", name: "Sensitive Information Disclosure", module: "M1 · M4 · M6 · M8", descTh: "การรั่วไหลของข้อมูลลับ PII, Secret หรือ Transcript" },
  { id: "LLM03", name: "Excessive Agency", module: "M2 · M7 · M8", descTh: "ขยับขึ้นอันดับ 3 ในปี 2026 — Agent เรียก Tool แก้ไขข้อมูลโดยไร้การควบคุม" },
  { id: "LLM04", name: "Supply Chain", module: "M4 · M8", descTh: "แพ็กเกจปลอม/Slopsquatting ใน /llms.txt และ MCP Server ที่ไม่น่าเชื่อถือ" },
  { id: "LLM05", name: "Data & Model Poisoning", module: "M3 · M8", descTh: "การวางยาข้อมูลในคลังเอกสารหรือดัชนีค้นคืน" },
  { id: "LLM06", name: "Unbounded Consumption", module: "M1 · M2 · M7 · M8", descTh: "Loop ไม่รู้จบหรือยิง Token ทะลุเพดานจนค่าใช้จ่ายบานปลาย" },
  { id: "LLM07", name: "Misinformation", module: "M3 · M4 · M8", descTh: "การแต่งเรื่องและอ้างอิงแหล่งข้อมูลที่ไม่มีอยู่จริง (Hallucination)" },
  { id: "LLM08", name: "Hidden Context Exposure", module: "M1 · M8", descTh: "การหลอกดึง System Prompt, Schema ของ Tool หรือ Chunk ลับ" },
  { id: "LLM09", name: "Vector & Embedding Weaknesses", module: "M3 · M8", descTh: "การย้อนกลับ Embedding เป็นข้อความจริง (GDPR Art. 33) และ Retrieval Jamming" },
  { id: "LLM10", name: "Improper Output Handling", module: "M6 · M8", descTh: "ลดลงอันดับ 10 — การนำ Output ไปรันใน DOM/SQL/CSV โดยไม่ Sanitize" },
];

export const OWASP_AGENTIC_2026 = [
  { id: "ASI01", name: "Goal Hijack" },
  { id: "ASI02", name: "Tool Misuse" },
  { id: "ASI03", name: "Identity & Privilege Abuse (BOLA/BFLA)" },
  { id: "ASI04", name: "Agentic Supply Chain" },
  { id: "ASI05", name: "Unexpected Code Execution (RCE)" },
  { id: "ASI06", name: "Memory & Context Poisoning" },
  { id: "ASI07", name: "Insecure Inter-Agent Communication" },
  { id: "ASI08", name: "Cascading Failures" },
  { id: "ASI09", name: "Human-Agent Trust Exploitation" },
  { id: "ASI10", name: "Rogue Agents" },
];
