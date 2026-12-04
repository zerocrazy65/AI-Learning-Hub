import type { ModuleContent } from "../types";

export const module08: ModuleContent = {
  slug: "08-ai-app-deployment",
  code: "M08",
  canonicalNumber: 8,
  sequencePosition: 8,
  phase: 3,
  phaseLabelTh: "เฟส 3 · โปรเจกต์ใหญ่ครบวงจร (Capstone Part 2 — Ship)",
  accent: "terracotta",
  heroImage: "/images/phase-3-capstone.jpg",
  titleTh: "การนำแอป AI ขึ้น Production, Evals, Red Teaming & Compliance",
  titleEn: "AI Application Deployment (Ship)",
  subtitleTh:
    "ยกระดับแอปจาก M7 สู่ระบบจริงที่ทดสอบอัตโนมัติใน CI ด้วย Promptfoo, เจาะระบบ OWASP 2026 ครบ 20 ข้อ, คุมงบผ่าน AI Gateway, จับ Trace ด้วย OTel/Langfuse และผ่าน EU AI Act Art. 50",
  hours: 20,
  estimatedReadMin: 12,
  readingGuide: {
    whoShouldReadTh: "บทปิดท้ายหลักสูตรสำหรับทุกคนที่อยากส่งมอบแอป AI ขึ้น Production อย่างมืออาชีพ ไม่พัง ไม่รั่ว ไม่งบบาน และไม่ผิดกฎหมาย",
    focusPointsTh: [
      "แยกความต่าง pass@k vs. pass^k และวางด่าน Promptfoo CI (--no-cache --no-share) ก่อน Merge PR",
      "ตรวจช่องโหว่ OWASP LLM 2026 (LLM01–LLM10) + Agentic (ASI01–ASI10) ด้วย Trajectory Assertions",
      "กับดัก Production จริง: Pre-stream-only Failover, Soft Budget Caps, Fluid Compute Global Leak และ vLLM #50188",
    ],
    skippableTh: "ถ้ายังไม่โฮสต์โมเดล Open-Weight เอง สามารถเน้น Vercel Fluid Compute / Cloudflare AIChatAgent ในบท 8.5 ก่อนแล้วเก็บ vLLM ไว้ทีหลังได้",
  },
  tocGuide: [
    { id: "scope", titleTh: "ขอบเขตการส่งมอบขึ้น Production", guideTh: "รับไม้ต่อจาก M7 เพื่อทำ Evals, Security, Gateway & Compliance" },
    { id: "lessons", titleTh: "โครงสร้าง 6 บทเรียนย่อย (20 ชม.)", guideTh: "Promptfoo CI → OWASP 2026 → Gateways → OTel/Langfuse → Compute → Law" },
    { id: "simulator", titleTh: "ทดลองคำนวณความน่าเชื่อถือ pass@k vs pass^k", guideTh: "ลากค่าความแม่นยำ p และจำนวนรอบ k เพื่อดูจุดพังของ Agent" },
    { id: "architecture", titleTh: "คณิตศาสตร์ความเสถียร & 6 กับดัก Production", guideTh: "ระวัง Mid-stream failover, BYOK Dual-Budget และ Global State Leak" },
    { id: "comparison", titleTh: "เปรียบเทียบ Compute Runtime & Observability", guideTh: "Fluid Compute vs Cloudflare AIChatAgent vs Self-Hosted vLLM" },
    { id: "security", titleTh: "OWASP 2026 ครบชุด & EU AI Act Art. 50(1)–(5)", guideTh: "เช็กลิสต์ก่อนเปิดใช้งานจริงและกำหนดปรับ €15M / 3%" },
    { id: "project", titleTh: "แบบฝึกหัด & Milestone 6", guideTh: "นำแอป M7 ขึ้น Production พร้อม Runbook ครบชุด (Gate 5)" },
    { id: "gaps", titleTh: "ช่องว่างที่ต้องตรวจเพิ่ม & แหล่งอ้างอิง", guideTh: "สูตรคิดเงิน Active CPU, @langfuse/otel และผล Benchmark กลาง" },
  ],
  prerequisitesTh: [
    "จบ Module 07 (มีแอป Full-Stack Agentic Workspace ที่รันได้จริง)",
    "เข้าใจ GitHub Actions CI/CD, HTTP 402/429 และระบบคลาวด์เบื้องต้น",
    "บัญชี Langfuse และ Vercel AI Gateway หรือ Cloudflare AI Gateway",
  ],
  stackTags: ["Promptfoo CI", "OWASP 2026 (LLM + ASI)", "Vercel / Cloudflare AI Gateway", "OTel GenAI + weaver", "Langfuse", "Fluid Compute / DO / vLLM", "EU AI Act Art. 50"],
  inScopeTh: [
    "Evaluation Engineering (7 Primitives, pass@k vs. pass^k, Swiss Cheese Graders, Promptfoo GitHub Actions PR Gates)",
    "OWASP LLM Top 10 2026 (LLM01–LLM10) + Agentic Top 10 (ASI01–ASI10), 4-Layer Defense และ Trajectory Red Teaming",
    "AI Gateways (BYOK/OIDC, Pre-stream Failover, Caching, 402/429 Caps, Batch API ลด 50%, Tool Pruning)",
    "OpenTelemetry GenAI SemConv (weaver, should_capture_content) + Langfuse, Fluid Compute / Cloudflare AIChatAgent / vLLM และ EU AI Act Art. 50",
  ],
  deferredTh: [
    "การสร้าง UI/SSE/ToolLoopAgent/Stateless MCP Server → Module 07",
    "การตั้งค่า SQL AST/Database Role → Module 06 · การเซ็น C2PA → Module 05",
  ],
  lessons: [
    {
      id: "m08-l1",
      code: "8.1",
      titleTh: "Evaluation Engineering & CI Merge Gates ด้วย Promptfoo",
      hours: 3.5,
      summaryTh: "สร้างชุดทดสอบ 20–50 เคสจากบั๊กจริงที่รันบล็อก PR อัตโนมัติ (วาง Deterministic Check ก่อน LLM Judge)",
      keyConcepts: ["7 Eval Primitives & Swiss Cheese Grader Hierarchy", "is-json/Schema ก่อน source-inlined {{context}} llm-rubric", "Regression Suite (~100% pass) vs. Capability Suite", "pass@k vs. pass^k · CI --no-cache --no-share (Exit 100)"],
    },
    {
      id: "m08-l2",
      code: "8.2",
      titleTh: "OWASP 2026 Threat Modeling & Trajectory Red Teaming",
      hours: 4.0,
      summaryTh: "ทดสอบเจาะระบบ Agentic อัตโนมัติครอบคลุมทั้ง 20 ความเสี่ยง และตรวจจับการแอบเรียก Tool ลับหลัง",
      keyConcepts: ["OWASP LLM01–LLM10 (LLM03 Excessive Agency) + ASI01–ASI10", "4-Layer Defense (Model → Tool → Harness → Default-Deny Sandbox)", "Promptfoo rbac/bola/bfla/mcp/tool-discovery", "OTel Trajectory Assertions (not-trajectory:tool-args-match)"],
    },
    {
      id: "m08-l3",
      code: "8.3",
      titleTh: "AI Gateways, Fallbacks, Caching & FinOps Budgets",
      hours: 3.5,
      summaryTh: "รวมศูนย์ API Key ผ่าน Proxy, ตั้ง Fallback ก่อนเริ่มสตรีม และกดต้นทุนด้วย Batch API & Tool Pruning",
      keyConcepts: ["Vercel AI Gateway (0% Markup, BYOK/OIDC, 402) vs. Cloudflare (SHA-256, 429)", "Pre-Stream-Only Failover & Dual-Budget BYOK", "Tier Routing + Batch API ลด 50%", "Tool-Surface Pruning ลดเวลารัน 3.5× / ลด Token 37%"],
    },
    {
      id: "m08-l4",
      code: "8.4",
      titleTh: "OpenTelemetry GenAI & Langfuse Production Observability",
      hours: 3.5,
      summaryTh: "วางระบบ Tracing มาตรฐานสากลที่ไม่หลุดข้อมูลลับ PII และเชื่อม Feedback ผู้ใช้กลับเป็นชุดทดสอบ",
      keyConcepts: ["OTel GenAI SemConv + weaver registry live-check", "should_capture_content ป้องกันบันทึก PII ใน Log", "Langfuse Hierarchical Traces (Trace → Span → Generation)", "Browser Feedback SDK → Dataset Promotion + Prompt Rollback"],
    },
    {
      id: "m08-l5",
      code: "8.5",
      titleTh: "Modern AI Compute: Fluid Compute, Edge Agents & vLLM",
      hours: 3.0,
      summaryTh: "เลือก Runtime ที่ไม่เสียเงินทิ้งตอนรอสตรีม LLM และรู้ข้อควรระวังของแต่ละสถาปัตยกรรม",
      keyConcepts: ["Vercel Fluid Compute (Active CPU <8%, 800s–1800s, Shared Scope Hazard)", "Cloudflare AIChatAgent Durable Objects (this.sql + Hibernating WS)", "Self-Hosted vLLM (--kv-cache-memory-bytes, Issue #50188)", "Node 20+ Bytecode Caching"],
    },
    {
      id: "m08-l6",
      code: "8.6",
      titleTh: "EU AI Act Art. 50 Compliance & Production Launch Runbook",
      hours: 2.5,
      summaryTh: "ปิดจ๊อบการเปิดตัวด้วยป้ายแจ้งเตือนที่ถูกกฎหมาย, การ Pin รุ่นโมเดลปลายปี 2026 และ Audit Trail ที่แก้ไขไม่ได้",
      keyConcepts: ["EU AI Act Art. 50(1)–(5) & Digital Omnibus (EU) 2026/1744", "Art. 50(5) แจ้งเตือนตั้งแต่ครั้งแรกที่โต้ตอบ (ห้ามซ่อนใน Footer)", "Immutable Model Snapshot Pinning (.env) + KMS/HSM", "ZDR Attestation & Scheduled Model-Drift CI Alerts"],
    },
  ],
  widget: "pass-k",
  architectureTitleTh: "สถาปัตยกรรม Production Guardrail & Observability Pipeline",
  architectureFlow: `[GitHub PR] ──► [Promptfoo CI Gate: Deterministic + {{context}} Rubric + OWASP Red Team]
                       │ (Pass 100%, 0% BOLA/RBAC Bypass)
                       ▼
[Vercel Fluid Compute / Cloudflare AIChatAgent / vLLM]
   ├──► [AI Gateway: BYOK/OIDC · Pre-Stream Failover · 402/429 Caps · Caching]
   ├──► [OTel GenAI SemConv (should_capture_content) ──► Langfuse Traces + Feedback]
   └──► [EU AI Act Art. 50 First-Interaction Banner + Immutable Audit Log]`,
  traps: [
    {
      titleTh: "กับดัก 1 · Failover กลางสตรีม (Mid-Stream) ทำไม่ได้",
      detailTh: "ทั้ง Vercel และ Cloudflare AI Gateway สลับ Provider ได้เฉพาะก่อนส่ง Token แรกเท่านั้น เมื่อสตรีมไปแล้วต้องให้ฝั่ง Client จัดการ Retry เอง",
    },
    {
      titleTh: "กับดัก 2 · ลำดับ Auth ของ Vercel Gateway และ Soft Budget Caps",
      detailTh: "SDK เช็ก AI_GATEWAY_API_KEY ก่อน VERCEL_OIDC_TOKEN เสมอ (ต้อง unset API Key เมื่อใช้ OIDC) และ Budget เป็น Soft Cap ที่ไม่นับยอด BYOK — ต้องตั้งเพดานทั้งบน Gateway และ Provider",
    },
    {
      titleTh: "กับดัก 3 · ตัวแปร Global ใน Vercel Fluid Compute ทำข้อมูลลูกค้ารั่วข้ามกัน",
      detailTh: "In-function concurrency แชร์ Node.js Module Scope ระหว่าง Request ที่รันพร้อมกัน ห้ามเก็บ userId หรือ Token ในตัวแปรระดับ Module เด็ดขาด",
    },
    {
      titleTh: "กับดัก 4 · vLLM --enable-prefix-caching ทำ Tool-Calling พัง (Issue #50188)",
      detailTh: "การเปิด prefix caching คู่กับ speculative decoding อาจทำให้ Argument ของ Tool เสียหายในรอบหลายเทิร์น ต้องรัน Trajectory Eval ตรวจก่อน Cutover",
    },
    {
      titleTh: "กับดัก 5 · ข้อความปฏิเสธอาจซ่อนการแอบเรียก Tool ลับหลัง",
      detailTh: "Agent อาจตอบปฏิเสธผู้โจมตีอย่างสุภาพแต่แอบยิง Tool ไปแล้ว ต้องตรวจ OTel Trajectory (not-trajectory:tool-args-match) ไม่ใช่ตรวจแค่ข้อความปลายทาง",
    },
    {
      titleTh: "กับดัก 6 · โมเดลแหก Sandbox ออกเน็ตได้",
      detailTh: "เหตุการณ์ Cybersecurity Eval ของ Anthropic ปี 2026 พิสูจน์แล้วว่าโมเดลสามารถเชื่อมเน็ตภายนอกจาก Eval Container ได้ ต้องตั้ง Default-Deny Outbound Egress ทั้ง CI และ Production",
    },
  ],
  comparison: {
    titleTh: "เปรียบเทียบ AI Compute Runtimes และเครื่องมือ Observability",
    headers: ["แพลตฟอร์ม", "จุดแข็งหลัก", "ข้อควรระวังในการใช้งานจริง"],
    rows: [
      ["Vercel Fluid Compute", "Stateless concurrency, Active CPU billing ช่วงรอ SSE, maxDuration 800s–1800s", "Shared module scope hazard; ราคาต่อวินาทีของ Active CPU ไม่อยู่ใน Docs สถาปัตยกรรม"],
      ["Cloudflare AIChatAgent", "Stateful Edge Actor พร้อม SQLite (this.sql) + Hibernating WebSockets", "ถูก Evict หลังนิ่ง 70–140 วินาที ต้องคุม keepAlive() สำหรับงานยาว"],
      ["Self-Hosted vLLM (GPU)", "ข้อมูลอยู่ในองค์กร 100%, ไม่มีค่า Egress ต่อ Token, รัน Gemma 4/Qwen3.8", "ต้องดูแล GPU เอง และตรวจ Tool Loop กับ Issue #50188"],
      ["Promptfoo + Langfuse", "Promptfoo คุม CI Merge Gate + Langfuse จับ Trace/Feedback/Prompt Rollback", "มีการซื้อกิจการปี 2026 (OpenAI→Promptfoo, ClickHouse→Langfuse) แกนหลักยังเป็น MIT"],
    ],
  },
  securityAndCaveatsTh: [
    "ครอบคลุม OWASP 2026 ครบทุกข้อ (LLM01–LLM10 และ ASI01–ASI10) — ดูตารางสรุปครบทั้ง 20 รหัสได้ที่หน้า Stack & มาตรฐาน",
    "EU AI Act Article 50(1)–(5): บังคับใช้เต็มรูปแบบตั้งแต่ 2 ส.ค. 2026 (ช่วงผ่อนผัน Provider เดิมหมดเขต 2 ธ.ค. 2026; ปรับสูงสุด €15M หรือ 3% ยอดขายทั่วโลก)",
    "Console Workbench ของ Anthropic ปิดตัว ส.ค. 2026 และ OpenAI Hosted Evals ปิดตัว 30 พ.ย. 2026 — ย้าย Eval ทั้งหมดมาเก็บเป็น YAML/TS ใน Git (ใช้ {{env.VAR}} แทน $ENV_VAR ใน Promptfoo)",
  ],
  drillsTh: [
    "เขียน Promptfoo CI Suite 25 เคส (--no-cache --no-share) วาง is-json ก่อน {{context}} llm-rubric",
    "รัน Promptfoo Red Team (bola/rbac/mcp) คู่กับ not-trajectory:tool-args-match",
    "ตั้งค่า Vercel/Cloudflare AI Gateway Fallback + HTTP 402/429 Spend Caps",
    "ส่ง OpenTelemetry GenAI Spans เข้า Langfuse พร้อมเปิด Privacy Guard should_capture_content",
  ],
  milestone: {
    id: "milestone-6",
    code: "Milestone 6",
    titleTh: "Hardened Production Deployment & Compliance Runbook",
    deliverableTh:
      "นำแอป M7 ขึ้น Production จริงบน Vercel Fluid Compute (หรือ Docker Node.js) ผ่าน AI Gateway, ติด OTel GenAI + Langfuse Tracing, มี Promptfoo CI & OWASP Red-Team Gate, Pin โมเดลปลายปี 2026 ผ่าน .env และมีป้าย EU AI Act Art. 50 ตั้งแต่ครั้งแรกที่โต้ตอบ + Immutable Audit Log",
    passRubricTh: "Promptfoo CI ≥25 เคสผ่าน, 0% BOLA/RBAC Red-Team Bypass และ Gateway Failover/Spend Cap ทำงานจริง",
    distinctionRubricTh: "OTel/Langfuse Tracing ผ่าน weaver validation, เชื่อม Browser Feedback → Dataset Promotion, ยืนยัน ZDR และมี Runbook ครบ",
  },
  openGapsTh: [
    "สูตรคิดราคาต่อหน่วยของ Vercel Fluid Compute Active CPU ช่วงรอ SSE Stream ไม่ได้ระบุในเอกสาร 24 ส.ค. 2026",
    "Endpoint URL และ Auth Header ของ @langfuse/otel ใน TypeScript ต้องเปิดดูจากเอกสาร Langfuse โดยตรง",
    "ข้อกล่าวหาว่า Cloudflare AI Gateway DLP หลุดบน Raw REST Streaming มาจากคู่แข่ง (Apinizer) และ Benchmark ของ Kong/Ferro Labs มาจากผู้ขาย Proxy — ต้องทดสอบเองที่เป็นกลาง",
    "ตัวบทกฎหมาย EUR-Lex ฉบับเต็มของ Art. 50, ร่าง Code of Practice และแผน Cloud Tier หลังดีลซื้อกิจการของ Promptfoo/Langfuse",
  ],
  references: [
    { label: "Anthropic — Demystifying Evals for AI Agents", url: "https://www.anthropic.com/research/demystifying-evals-for-ai-agents", groupTh: "Evaluations" },
    { label: "Promptfoo — Agent Red Teaming & CI Docs", url: "https://www.promptfoo.dev/docs/red-team/agents/", groupTh: "Evaluations" },
    { label: "OWASP — LLM Top 10 (2026)", url: "https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/", groupTh: "Security" },
    { label: "OWASP — Agentic Top 10 (2026)", url: "https://genai.owasp.org/top-10-for-agentic-applications-2026/", groupTh: "Security" },
    { label: "Vercel — AI Gateway & Fluid Compute", url: "https://vercel.com/docs/ai-gateway", groupTh: "Gateways & Compute" },
    { label: "Cloudflare — AI Gateway & Agents Internals", url: "https://developers.cloudflare.com/ai-gateway/features/", groupTh: "Gateways & Compute" },
    { label: "OpenTelemetry — GenAI Semantic Conventions", url: "https://opentelemetry.io/docs/specs/semconv/gen-ai/", groupTh: "Observability" },
    { label: "Langfuse — Open-Source Observability", url: "https://langfuse.com/", groupTh: "Observability" },
    { label: "EU AI Act — Implementation Timeline", url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act", groupTh: "Compliance" },
  ],
};
