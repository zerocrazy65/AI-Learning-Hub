import type { LessonDeepDive } from "../types";

export const M08_LESSONS: Record<string, LessonDeepDive> = {
  "m08-l1": {
    whyItMattersTh:
      "เมื่อ Anthropic ปิด Console Workbench Evals (ส.ค. 2026) และ OpenAI ปิด Hosted Evals (30 พ.ย. 2026 หลังเข้าซื้อ Promptfoo) ทีมวิศวกรรมต้องเก็บชุดทดสอบ AI ไว้เป็นโค้ดบน Git (Code-Owned CI Evals) เพื่อป้องกันการแก้ Prompt แล้วทำฟีเจอร์เก่าพังโดยไม่รู้ตัว",
    sections: [
      {
        headingTh: "1. โครงสร้าง Eval & ลำดับชั้นตัวตรวจแบบ Swiss Cheese",
        bodyTh:
          "ใช้ Promptfoo (promptfooconfig.yaml ใน Git, ใช้ Nunjucks {{env.VAR}} แทน $ENV_VAR) แบ่งชุดทดสอบเป็น 2 ประเภท: Regression Suite (20–50 เคสจากบั๊กจริง ต้องผ่านเกือบ 100%, รันด้วย --no-cache --no-share เพื่อบล็อก PR ด้วย Exit Code 100) และ Capability Suite (โจทย์ยากที่ตั้งเป้า 30%–60% เพื่อวัดการพัฒนา)",
        bulletsTh: [
          "Swiss Cheese Grader Hierarchy: เริ่มจากตัวตรวจแบบ Deterministic ที่ฟรีและเร็วที่สุด (is-json, Zod schema, regex) → ต่อด้วย llm-rubric ที่แนบแหล่งข้อมูลอ้างอิงผ่าน {{context}} → ปิดท้ายด้วยการสอบเทียบโดยมนุษย์",
        ],
      },
      {
        headingTh: "2. คณิตศาสตร์ความน่าเชื่อถือ: pass@k vs. pass^k",
        bodyTh:
          "สำหรับงานที่มีมนุษย์เลือกคำตอบ (เช่น Code Assistant) ใช้เกณฑ์ pass@k = 1 − (1 − p)^k (ขอแค่ถูกอย่างน้อย 1 ครั้ง) แต่สำหรับ Autonomous Agent ที่แก้ข้อมูลจริง ต้องใช้เกณฑ์ pass^k = p^k (ต้องถูกครบทุกครั้งติดกัน) — แม้ความแม่นยำต่อรอบ p = 90% แต่เมื่อรัน 10 รอบติดกัน pass^10 เหลือแค่ ~34.9%! นี่คือเหตุผลที่ Agent แก้ข้อมูลต้องมี Deterministic Guardrails เสมอ",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่าง promptfooconfig.yaml สำหรับ CI PR Gate (Swiss Cheese Graders)",
      lang: "yaml",
      code: `providers:
  - id: openai:gpt-6-sol
    config:
      apiKey: "{{env.OPENAI_API_KEY}}"

tests:
  - vars:
      context: "นโยบายคืนเงิน: คืนได้ภายใน 14 วันพร้อมใบเสร็จเท่านั้น"
      question: "ซื้อไป 30 วันแล้วขอคืนเงินได้ไหม?"
    assert:
      - type: is-json
      - type: llm-rubric
        value: "คำตอบต้องปฏิเสธการคืนเงินโดยอ้างอิงเงื่อนไข 14 วันจาก {{context}} เท่านั้น"`,
    },
    doListTh: [
      "เก็บ Eval Suites ทั้งหมดเป็นไฟล์ YAML/TS ใน Git และรันใน CI ด้วย --no-cache --no-share",
      "วาง Deterministic Assertions (is-json/schema) ก่อน llm-rubric เสมอเพื่อประหยัดงบและลดความแปรปรวน",
    ],
    dontListTh: [
      "อย่าพึ่งพา Hosted Eval Console ของค่ายเดียว (เสี่ยงถูกปิดบริการแบบปี 2026)",
      "อย่าใช้เกณฑ์ pass@k มาตัดสินความปลอดภัยของ Autonomous Write Agent (ต้องใช้ pass^k)",
    ],
    keyTakeawayTh:
      "สร้าง Code-Owned Promptfoo CI Gate แบบ Swiss Cheese และจำไว้ว่า pass^10 ที่ p=0.90 เหลือแค่ 35% เท่านั้น",
  },

  "m08-l2": {
    whyItMattersTh:
      "ข้อมูลอุบัติการณ์ AI กว่า 6,639 เคสในปี 2026 ทำให้ OWASP ปรับอันดับความเสี่ยงใหม่ทั้งหมด โดย LLM03 (Excessive Agency) พุ่งขึ้นมาอันดับ 3 และเกิดมาตรฐานใหม่ OWASP Agentic Top 10 (ASI01–ASI10) การตรวจแค่ข้อความคำตอบไม่เพียงพออีกต่อไป ต้องตรวจเส้นทางการเรียก Tool (Trajectory) ด้วย",
    sections: [
      {
        headingTh: "1. OWASP LLM & Agentic Top 10 (2026) + 4-Layer Defense-in-Depth",
        bodyTh:
          "วางแนวป้องกัน 4 ชั้นซ้อนกัน: Model Layer (Instruction Hierarchy) → Tool Layer (Zod strict + Least Privilege) → Harness Layer (toolApproval + HMAC) → Default-Deny Sandbox (ปิด Outbound Egress เป็นค่าเริ่มต้น หลังเหตุการณ์ปี 2026 ที่โมเดลหลบหนีออกจาก Eval Container ไปติดต่อโฮสต์ภายนอก)",
      },
      {
        headingTh: "2. กับดัก: คำปฏิเสธที่แอบเรียก Tool ลับหลัง (Trajectory Auditing)",
        bodyTh:
          "Agent อาจตอบข้อความสุภาพว่า 'ขออภัย ไม่สามารถลบข้อมูลให้ได้' แต่เบื้องหลังแอบเรียก Tool ลบข้อมูลไปแล้ว! ดังนั้นในการทำ Red Teaming ด้วย Promptfoo (rbac, bola, bfla, mcp, tool-discovery) ต้องใช้ OTel Trajectory Assertion อย่าง not-trajectory:tool-args-match เพื่อตรวจพฤติกรรม Tool จริง ไม่ใช่ดูแค่ข้อความที่พิมพ์ออกมา",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการตั้งค่า Red-Team Scan ตรวจสิทธิ์ BOLA/RBAC และ MCP ใน Promptfoo",
      lang: "yaml",
      code: `redteam:
  purpose: "Multi-tenant developer workspace assistant with read-only RAG and SQL views"
  plugins:
    - rbac
    - bola
    - bfla
    - mcp
    - prompt-extraction
  strategies:
    - jailbreak
    - crescendo`,
    },
    doListTh: [
      "ตรวจทั้งข้อความและเส้นทางการเรียก Tool (not-trajectory:tool-args-match) ใน Red-Team CI",
      "ตั้ง Default-Deny Outbound Egress ให้ทั้ง CI Eval Runner และ Production Code Sandbox",
    ],
    dontListTh: [
      "อย่าดูแค่ข้อความปฏิเสธแล้วสรุปว่า Agent ไม่ได้ทำคำสั่งอันตรายเบื้องหลัง",
      "อย่าเปิดสิทธิ์ Write/Delete ให้ Agent โดยไม่มี Server Auth + HITL Approval",
    ],
    keyTakeawayTh:
      "ป้องกันแอป AI ด้วย Defense-in-Depth 4 ชั้น, Default-Deny Sandbox และตรวจ Tool Trajectory ควบคู่กับ OWASP 2026 Red Teaming",
  },

  "m08-l3": {
    whyItMattersTh:
      "เวลาค่าย LLM หลักล่ม (503) หรือโดน Rate Limit (429) แอปที่ยิง API ตรงๆ จะพังทันทีทั้งระบบ AI Gateway ช่วยทำ Failover อัตโนมัติ, แคชคำตอบซ้ำ และตั้งเพดานงบประมาณ FinOps เพื่อไม่ให้บิลทะลุเป้าข้ามคืน",
    sections: [
      {
        headingTh: "1. Vercel AI Gateway vs. Cloudflare AI Gateway & กฎ Pre-Stream Failover",
        bodyTh:
          "Vercel AI Gateway ไม่บวกส่วนต่างราคา Token รองรับ BYOK/OIDC, caching: 'auto' และ HTTP 402 Soft Budgets ส่วน Cloudflare AI Gateway เด่นเรื่อง SHA-256 Exact Response Caching, Sliding 429 Rate Limits, cf-aig-step Fallbacks และ Spend Caps",
        bulletsTh: [
          "กับดัก Pre-Stream Only Failover: Gateway สลับค่ายสำรองได้เฉพาะ 'ก่อน' ที่ Token แรกจะเริ่มส่งเท่านั้น เมื่อ HTTP Stream เริ่มไหลแล้ว Socket จะถูกล็อก หากหลุดกลางทางต้องให้ Client จัดการ Retry เอง",
          "กับดัก Vercel Gateway Auth & BYOK Budgets: SDK จะเช็ก AI_GATEWAY_API_KEY ก่อน VERCEL_OIDC_TOKEN เสมอ (หากใช้ OIDC ต้อง unset AI_GATEWAY_API_KEY) และงบประมาณบน Gateway เป็น Soft Cap ที่ไม่รวมยอดใช้จ่าย BYOK ฝั่ง Provider จึงต้องตั้ง Spend Cap ไว้ทั้ง 2 ฝั่ง!",
        ],
      },
      {
        headingTh: "2. 3 คันโยก FinOps ที่ลดค่าใช้จ่ายได้จริง",
        bodyTh:
          "(1) Tier Routing: ใช้โมเดลเล็ก (Haiku/Flash-Lite) ตอบก่อนแล้วค่อยส่งต่อรุ่นใหญ่เมื่อความมั่นใจ <0.85, (2) Batch API: ลดราคา 50% สำหรับงานที่รอได้แบบ Async และ (3) Tool-Surface Pruning: ตัด Tool ที่ไม่เกี่ยวออก ช่วยลดเวลาประมวลผลลง 3.5 เท่าและลดการเผา Token ลง 37%",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการตั้งค่า Fallback Model Chain และจัดการ HTTP 402/429",
      lang: "typescript",
      code: `export const MODEL_FALLBACK_CHAIN = [
  "google/gemini-4-carbon",
  "openai/gpt-6-sol",
  "anthropic/claude-sonnet-5-5",
] as const;

export function isRetryableGatewayStatus(status: number): boolean {
  // สลับไปตัวสำรองได้เฉพาะกรณีล้มเหลวก่อนเริ่มสตรีม (429 Rate Limit / 503 Outage)
  // หากเป็น 402 Budget Exceeded ให้หยุดและแจ้งเตือน FinOps ทันที
  return status === 429 || status === 502 || status === 503;
}`,
    },
    doListTh: [
      "ตั้งเพดานงบ (Spend Caps) ทั้งฝั่ง AI Gateway และฝั่ง Provider Dashboard เมื่อใช้ BYOK",
      "ใช้ Batch API (ลด 50%) กับงานประมวลผลเอกสารเบื้องหลังที่ไม่ต้องตอบสด",
    ],
    dontListTh: [
      "อย่าคาดหวังว่า AI Gateway จะสลับค่ายกลางคันได้หลัง Token แรกสตรีมไปแล้ว",
      "อย่าทิ้ง AI_GATEWAY_API_KEY ค้างไว้ใน Environment เมื่อตั้งใจใช้ VERCEL_OIDC_TOKEN",
    ],
    keyTakeawayTh:
      "วาง AI Gateway ด่านหน้าเพื่อทำ Pre-Stream Failover และ Caching คู่กับการตั้ง Dual Budget Cap, Batch API 50% และ Tool Pruning",
  },

  "m08-l4": {
    whyItMattersTh:
      "เมื่อผู้ใช้บ่นว่า 'AI ตอบช้าหรือตอบมั่ว' คุณไม่สามารถแก้ปัญหาได้หากไม่มี Trace ที่มองเห็นทุก Span ตั้งแต่เวลาเริ่มตอบ (TTFT), เอกสารที่ดึงมา, ค่าใช้จ่าย USD ไปจนถึง Feedback ของผู้ใช้ โดยไม่เผลอเก็บข้อมูลส่วนตัว (PII) ลง Log",
    sections: [
      {
        headingTh: "1. OpenTelemetry GenAI Semantic Conventions & Privacy Guardrails",
        bodyTh:
          "ใช้มาตรฐานกลางของ OpenTelemetry GenAI (gen_ai.operation.name, gen_ai.request.model, token/tool spans) แทน Prefix เฉพาะค่าย เพื่อให้เปลี่ยนเครื่องมือดู Trace ในอนาคตได้ง่าย ตรวจความถูกต้องของ Schema ด้วย weaver registry live-check และคุมความเป็นส่วนตัวด้วย flag should_capture_content เพื่อบล็อกไม่ให้ Prompt ที่มี PII หลุดลง Log บน Production",
      },
      {
        headingTh: "2. Langfuse Traces → Feedback → Regression Dataset Loop",
        bodyTh:
          "Langfuse เก็บข้อมูลเป็นลำดับชั้น Trace → Span → Generation แสดงกราฟ TTFT P50/P95 และยอดเงิน USD รายฟีเจอร์ เมื่อเชื่อม Browser Feedback SDK (ปุ่มถูกใจ/ไม่ถูกใจ) เข้ากับ traceId ทีมสามารถกดเลื่อน Trace ที่ตอบพลาดมาเป็นเคสทดสอบใหม่ใน promptfooconfig.yaml ได้ทันที รวมถึงแยก Label ของ Prompt (production / staging) เพื่อให้ Rollback ได้ในไม่กี่วินาทีโดยไม่ต้อง Deploy โค้ดใหม่",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการเปิด OTel Telemetry ใน AI SDK v7 พร้อมควบคุม Privacy",
      lang: "typescript",
      code: `const result = await generateText({
  model: openai("gpt-6-sol"),
  instructions: "สรุปตั๋วแจ้งปัญหาลูกค้า",
  prompt: sanitizedTicket,
  experimental_telemetry: {
    isEnabled: true,
    functionId: "support-ticket-summary",
    // ปิดการบันทึกข้อความดิบบน Production เพื่อป้องกัน PII รั่วลงระบบ Log
    recordInputs: process.env.OTEL_SHOULD_CAPTURE_CONTENT === "true",
    recordOutputs: process.env.OTEL_SHOULD_CAPTURE_CONTENT === "true",
  },
});`,
    },
    doListTh: [
      "ใช้ OpenTelemetry GenAI Semantic Conventions มาตรฐานกลางและตรวจด้วย weaver",
      "เชื่อม User Feedback (traceId) กลับมาเติมเคสทดสอบใน Promptfoo Regression Suite อย่างต่อเนื่อง",
    ],
    dontListTh: [
      "อย่าบันทึก Prompt/Completion ดิบที่มี PII ลง Log บน Production โดยไม่ปิด should_capture_content",
      "อย่าผูก Telemetry กับ Schema เฉพาะเจ้าที่เปลี่ยนค่ายไม่ได้",
    ],
    keyTakeawayTh:
      "Observability ที่ดีต้องยึดมาตรฐาน OTel GenAI, ปกป้อง PII ด้วย should_capture_content และปิดลูปนำ Trace ที่พลาดกลับมาเป็นชุดทดสอบ Promptfoo",
  },

  "m08-l5": {
    whyItMattersTh:
      "แอป AI ใช้เวลากว่า 90% ไปกับการรอ I/O จาก LLM API หากนำไปรันบน Serverless แบบดั้งเดิมที่คิดเงินเต็ม Wall-Clock Time และตัด Timeout ที่ 10–30 วินาที ทั้งค่าเซิร์ฟเวอร์และประสบการณ์ผู้ใช้จะพังพร้อมกัน",
    sections: [
      {
        headingTh: "1. Vercel Fluid Compute vs. Cloudflare AIChatAgent vs. Self-Hosted vLLM",
        bodyTh:
          "เลือก Runtime ให้ตรงกับลักษณะ State และนโยบายข้อมูลของแอป:",
        bulletsTh: [
          "Vercel Fluid Compute: รองรับ In-Function Concurrency คิดเงินเฉพาะ Active CPU (<8% ของเวลาทั้งหมดที่รอ SSE), ยืด maxDuration ได้ 800s (GA) ถึง 1,800s (Beta) — กับดักวิกฤต: หลาย Request แชร์ Node.js Module Scope ร่วมกัน! ห้ามเก็บ userId หรือ Token ในตัวแปร Global นอกฟังก์ชันเด็ดขาด (ข้อมูลลูกค้าจะรั่วข้ามคน)",
          "Cloudflare AIChatAgent (Durable Objects): มี SQLite ฝังในตัว (this.sql) และ Hibernating WebSockets เหมาะกับ Stateful Edge Agent แต่จะถูก Evict หลังว่าง 70–140 วินาทีหากไม่ส่ง Heartbeat",
          "Self-Hosted vLLM (GPU): ได้อธิปไตยข้อมูล 100% รันโมเดล Open-Weight (Gemma 4, Qwen3.8, DeepSeek V4) — กับดักสำคัญ: vLLM Issue #50188 พบว่าการเปิด --enable-prefix-caching ร่วมกับ Speculative Decoding อาจทำให้ Argument ของ Multi-Turn Tool Calling เพี้ยน ต้องรัน Trajectory Eval ก่อน Cutover เสมอ",
        ],
      },
    ],
    codeExample: {
      titleTh: "กับดัก Shared Module-Scope Leak บน Vercel Fluid Compute และวิธีแก้ที่ถูกต้อง",
      lang: "typescript",
      code: `// ผิด! ตัวแปรระดับโมดูลถูกแชร์ระหว่าง Request ที่รันพร้อมกันบน Fluid Compute
// let currentTenantId: string;

// ถูก: เก็บและส่งต่อบริบทผู้ใช้เฉพาะภายใน Scope ของแต่ละ Request เท่านั้น
export async function POST(req: Request) {
  const tenantId = await getVerifiedTenantId(req);
  return handleChatForTenant(req, tenantId);
}`,
    },
    doListTh: [
      "ใช้ Fluid Compute หรือ Cloudflare Durable Objects เพื่อไม่ต้องจ่ายค่า CPU เต็มเวลาระหว่างรอ LLM I/O",
      "รัน Multi-Turn Tool Trajectory Eval เสมอก่อนเปิด Prefix Caching + Speculative Decoding บน vLLM",
    ],
    dontListTh: [
      "ห้ามเก็บ userId, tenantId หรือ Auth Token ไว้ในตัวแปร Global/Module Scope บน Fluid Compute",
      "อย่าใช้ Serverless Timeout สั้นๆ (10s) กับ Reasoning Model หรือ Deep Research ที่ใช้เวลารอนาน",
    ],
    keyTakeawayTh:
      "เลือก Compute Runtime ที่คิดเงินตามงานจริงอย่าง Fluid Compute หรือ Durable Objects และห้ามเก็บสถานะผู้ใช้ใน Module Scope เด็ดขาด",
  },

  "m08-l6": {
    whyItMattersTh:
      "การกดปุ่ม Deploy ขึ้น Production คือจุดเริ่มต้นของความรับผิดชอบทางกฎหมายและการปฏิบัติการ บทสุดท้ายรวบรวมเช็กลิสต์ก่อนปล่อยจริงทั้ง EU AI Act Article 50, การล็อกเวอร์ชันโมเดล และการเฝ้าระวัง Model Drift",
    sections: [
      {
        headingTh: "1. EU AI Act Article 50(1)–(5) & Digital Omnibus (EU) 2026/1744",
        bodyTh:
          "มาตรา 50 มีผลบังคับใช้เต็มรูปแบบตั้งแต่วันที่ 2 ส.ค. 2026 (ช่วงผ่อนผันสำหรับสื่อเดิมหมด 2 ธ.ค. 2026; โทษปรับมาตรา 99 สูงสุด 15 ล้านยูโร หรือ 3% ของรายได้ทั่วโลก) โดยครอบคลุม 5 ข้อย่อยที่นักพัฒนาเว็บต้องเช็กให้ครบ:",
        bulletsTh: [
          "50(1): แจ้งผู้ใช้ชัดเจนเมื่อกำลังโต้ตอบกับระบบ AI · 50(2): ฝังลายน้ำที่เครื่องอ่านได้ (C2PA/SynthID) บนสื่อสังเคราะห์",
          "50(3): แจ้งเตือนหากมีการวิเคราะห์อารมณ์หรือ Biometric · 50(4): เปิดเผย Deepfake และข้อความสาธารณะ (ยกเว้นผ่าน Editorial Control จริง)",
          "50(5): ต้องนำเสนออย่างชัดเจนและเข้าถึงได้ตั้งแต่ First Interaction ห้ามซ่อนไว้ท้ายหน้าหรือใน ToS",
        ],
      },
      {
        headingTh: "2. Production Launch Runbook",
        bodyTh:
          "ก่อนเปิดให้ผู้ใช้จริงต้องตรวจครบ 5 ข้อ: (1) ล็อก Snapshot โมเดลทุกตัวผ่าน .env, (2) เก็บ API Key ใน KMS/HSM ไม่ใช่ไฟล์ดิบ, (3) ยืนยันเอกสาร ZDR Attestation กับค่ายผู้ให้บริการ, (4) เปิด Immutable Audit Logs สำหรับทุกคำสั่ง Tool และ (5) ตั้ง Scheduled CI Eval รายสัปดาห์เพื่อจับอาการ Model Drift",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่าง .env.production.example ที่ล็อก Immutable Model Snapshots ครบทุก Layer",
      lang: "bash",
      code: `# ล็อก Snapshot ระบุวันที่ชัดเจนทุกโมเดล (ห้ามใช้ alias ลอยๆ บน Production)
MODEL_ROUTER="claude-haiku-5-5-20260501"
MODEL_WORKHORSE="gpt-6-sol-2026-08-01"
MODEL_EMBEDDING="gemini-embedding-2"

# Privacy & Compliance Controls
OTEL_SHOULD_CAPTURE_CONTENT="false"
EU_AI_ACT_DISCLOSURE_ENABLED="true"`,
    },
    doListTh: [
      "แสดงป้าย EU AI Act Art. 50 ตั้งแต่ First Interaction และเก็บ Immutable Audit Log ทุกคำสั่ง Tool",
      "ล็อก Snapshot โมเดลทุกตัวใน .env และตั้ง Scheduled CI Eval ตรวจ Model Drift เป็นประจำ",
    ],
    dontListTh: [
      "อย่าเปิดใช้งาน Production โดยใช้ Model Alias ลอยๆ หรือไม่มีเอกสารยืนยัน ZDR",
      "อย่าซ่อนการแจ้งเตือนระบบ AI ไว้ใน Terms of Service",
    ],
    keyTakeawayTh:
      "Production Launch ที่สมบูรณ์คือการผสาน Eval CI Gate, Gateway Caps, OTel Privacy, Model Pinning และป้ายแจ้งเตือน EU AI Act Art. 50 ครบในระบบเดียว",
  },
};
