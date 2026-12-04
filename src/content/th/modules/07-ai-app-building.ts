import type { ModuleContent } from "../types";

export const module07: ModuleContent = {
  slug: "07-ai-app-building",
  code: "M07",
  canonicalNumber: 7,
  sequencePosition: 7,
  phase: 3,
  phaseLabelTh: "เฟส 3 · โปรเจกต์ใหญ่ครบวงจร (Capstone Part 1 — Build)",
  accent: "terracotta",
  heroImage: "/images/phase-3-capstone.jpg",
  titleTh: "การสร้างแอปพลิเคชัน AI แบบ Full-Stack และ Stateless MCP",
  titleEn: "AI Application Building (Build)",
  subtitleTh:
    "รวมพลัง M1–M6 เป็นแอป Next.js ระดับ Production: Four-Zone BFF, SSE Generative UI, AI SDK v7 (ToolLoopAgent + toolApproval), Stateless MCP 2026-07-28 และเสียง WebRTC",
  hours: 22,
  estimatedReadMin: 12,
  readingGuide: {
    whoShouldReadTh: "หัวใจหลักของฝั่งการสร้างแอป (Build) — นำทุกอย่างจาก M1–M6 มาประกอบเป็น Multi-Tool AI Developer Workspace ด้วย TypeScript 100%",
    focusPointsTh: [
      "กฎเหล็ก UIMessage vs. ModelMessage: ต้องเก็บ UIMessage[] ใน PostgreSQL JSONB ห้ามเก็บ ModelMessage",
      "การย้ายมาใช้ Vercel AI SDK v7 (Output.object(), toolApproval, isStepCount(), WorkflowAgent)",
      "การเขียน Stateless MCP Server ตามสเปก 2026-07-28 (ไม่มี Mcp-Session-Id, ใช้ server/discover & SEP-2567)",
    ],
    skippableTh: "ถ้าแอปของคุณยังไม่มีระบบคุยด้วยเสียง สามารถทำแล็บ 7.1–7.5 ให้เสร็จสมบูรณ์ก่อน แล้วค่อยกลับมาเก็บ Realtime Voice ในบท 7.6 ได้",
  },
  tocGuide: [
    { id: "scope", titleTh: "ขอบเขต Build (M7) vs Ship (M8)", guideTh: "แยกงานสร้างแอปออกจากงาน Ops/Deploy อย่างชัดเจน" },
    { id: "lessons", titleTh: "โครงสร้าง 6 บทเรียนย่อย (22 ชม.)", guideTh: "BFF → SSE/UI → ToolLoopAgent → HITL → Stateless MCP → Voice" },
    { id: "architecture", titleTh: "สถาปัตยกรรม Four-Zone BFF & 5 กับดัก", guideTh: "ระวังแปลง UIMessage ทางเดียวและ Confused Deputy" },
    { id: "comparison", titleTh: "เปรียบเทียบ SDK, Voice & MCP Transport", guideTh: "Thin SDK vs AI SDK v7 · WebRTC vs WebSocket · Stateless MCP" },
    { id: "security", titleTh: "MCP OAuth (RFC 9207/CIMD) & ความปลอดภัย", guideTh: "กัน OAuth Mix-Up, State Handle Hijacking และ Voice Race Condition" },
    { id: "project", titleTh: "แบบฝึกหัด & Milestone 5", guideTh: "สเปก Multi-Tool AI Developer Workspace + เกณฑ์ผ่าน Gate 4" },
    { id: "gaps", titleTh: "ช่องว่างที่ต้องตรวจเพิ่ม & แหล่งอ้างอิง", guideTh: "ความต่างชื่อโมเดลเสียง OpenAI/Gemini และสถานะ SDK" },
  ],
  prerequisitesTh: [
    "จบ Modules 01, 02, 03, 05 และ 06 ครบ (Schema, Harness, RAG, DESIGN.md/C2PA, AST SQL)",
    "เชี่ยวชาญ React / Next.js App Router, TypeScript และ Node.js 22+ ESM",
    "PostgreSQL, Vercel AI SDK v7 และ @modelcontextprotocol/sdk",
  ],
  stackTags: ["Next.js App Router", "Vercel AI SDK v7", "ToolLoopAgent", "toolApproval + HMAC", "Stateless MCP 2026-07-28", "PostgreSQL JSONB", "UDP WebRTC"],
  inScopeTh: [
    "Four-Zone BFF Architecture, แยก API Key ไว้ฝั่ง Server 100%, และ Vercel AI SDK v7 (พร้อมตารางเทียบ v6)",
    "SSE Streaming, แยก canonical UIMessage จาก ModelMessage, PostgreSQL JSONB persistence และ Generative UI Cards",
    "ToolLoopAgent, Anthropic ACI (Poka-Yoke Zod, strict: true, repairToolCall), centralized toolApproval + HMAC และ WorkflowAgent",
    "สร้าง Stateless MCP Server (2026-07-28), Multimodal Files API Routing, Ephemeral-Token WebRTC Voice และรวม M3/M5/M6 เข้าด้วยกัน",
  ],
  deferredTh: [
    "AI Gateways (Vercel/Cloudflare), Fallback Chains และ HTTP 402/429 Spend Caps → Module 08",
    "CI-Blocking Promptfoo Suites, OWASP 2026 Red Teaming และ OpenTelemetry/Langfuse → Module 08",
    "Vercel Fluid Compute, Cloudflare Durable Agents, vLLM และ Launch Runbook → Module 08",
  ],
  lessons: [
    {
      id: "m07-l1",
      code: "7.1",
      titleTh: "Four-Zone BFF, Secret Isolation & Vercel AI SDK v7",
      hours: 3.0,
      summaryTh: "วางเส้นแบ่ง Trust Boundary ระหว่าง Browser กับ Server และอัปเกรดจาก AI SDK v6 สู่ v7",
      keyConcepts: ["Four-Zone Architecture (Browser/BFF/Postgres/External)", "Zero Client API Keys + HTTP 401 Auth", "AI SDK v7: Output.object(), toolApproval, isStepCount()", "Dynamic Provider Swapping"],
    },
    {
      id: "m07-l2",
      code: "7.2",
      titleTh: "SSE Streaming, UIMessage Persistence & Generative UI",
      hours: 4.0,
      summaryTh: "สตรีมข้อความและ Tool Skeleton ลื่นไหล พร้อมบันทึกสถานะการ์ด UI ลง PostgreSQL อย่างไม่สูญหาย",
      keyConcepts: ["canonical UIMessage[] vs. ephemeral ModelMessage", "บันทึก UIMessage[] ใน onFinish ของ toUIMessageStreamResponse()", "useChat + DefaultChatTransport / AbstractChat", "Generative UI Cards (M3 Citations · M5 DESIGN.md/C2PA · M6 SQL)"],
    },
    {
      id: "m07-l3",
      code: "7.3",
      titleTh: "Reusable ToolLoopAgent & Poka-Yoke ACI Engineering",
      hours: 4.0,
      summaryTh: "ออกแบบ Tool Interface ให้โมเดลเรียกผิดได้ยากที่สุด พร้อมฉีดสิทธิ์ Tenant โดยไม่ทำ Cache พัง",
      keyConcepts: ["callOptionsSchema + prepareCall ฉีด userId/tenantId", "Poka-Yoke Zod Schemas & per-tool strict: true", "stopWhen: isStepCount(n) กันงบบาน", "Structured Error Resubmission & repairToolCall"],
    },
    {
      id: "m07-l4",
      code: "7.4",
      titleTh: "Centralized toolApproval (HITL) & Durable WorkflowAgent",
      hours: 3.5,
      summaryTh: "หยุดรอมนุษย์กดอนุมัติด้วยลายเซ็น HMAC และรันงานยาวข้ามการ Restart เซิร์ฟเวอร์",
      keyConcepts: ["toolApproval ('user-approval' | 'approved' | 'denied')", "addToolApprovalResponse() + HMAC Replay Defense", "Workflow DevKit WorkflowAgent ('use workflow')", "Gemini background: true + last_event_id SSE"],
    },
    {
      id: "m07-l5",
      code: "7.5",
      titleTh: "สร้าง Stateless MCP Server ตามสเปก 2026-07-28",
      hours: 4.5,
      summaryTh: "เขียน MCP Server ที่สเกลหลัง Load Balancer ได้จริงโดยไม่ต้องจำ Session ในแรม",
      keyConcepts: ["Stateless Streamable HTTP (เลิก Mcp-Session-Id & HTTP+SSE)", "Mcp-Method/Mcp-Name Headers & server/discover (ttlMs)", "SEP-2567 Server-Minted Opaque State Handles", "MRTR (input_required), RFC 9207 iss & CIMD OAuth"],
    },
    {
      id: "m07-l6",
      code: "7.6",
      titleTh: "Multimodal Files API & Ephemeral-Token WebRTC Voice",
      hours: 3.0,
      summaryTh: "ส่งไฟล์ขนาดใหญ่โดยไม่พอง Base64 และสร้างระบบคุยเสียงสองทางที่รองรับการพูดแทรก (Barge-In)",
      keyConcepts: ["Gemini Files API (2 GB/48h) vs. OpenAI (10 MiB inline / 512 MB)", "วาง File URI ก่อน Prompt รักษา Cache 95%", "UDP WebRTC (Browser) + 4-Step Ephemeral Token", "4-State Barge-In + turnId ยกเลิก Tool ค้าง"],
    },
  ],
  architectureTitleTh: "สถาปัตยกรรม Four-Zone Full-Stack AI Workspace",
  architectureFlow: `[Zone 1: Browser Client — ไร้ API Key]
  useChat<WorkspaceUIMessage>() · Generative UI Cards (M3/M5/M6) · ปุ่ม Approve/Reject
                 │ SSE Stream / HTTP POST (หรือ Ephemeral-Token WebRTC สำหรับเสียง)
═════════════════╪═════════════════ Server Trust Boundary ═════════════════
[Zone 2: Server BFF & Agent Runtime (Next.js App Router, Node.js 22+ ESM)]
  getUser() Auth · convertToModelMessages(uiMessages) · ToolLoopAgent · HMAC toolApproval
        ┌────────┴────────┐
        ▼                 ▼
[Zone 3: PostgreSQL]   [Zone 4: External Services]
  chat_threads (JSONB)   Frontier LLM APIs (Gemini / OpenAI / Anthropic)
  doc_chunks (M3 RAG)    Stateless MCP 2026-07-28 Servers (Load-Balanced)
  Curated Views (M6)
  mcp_state_handles`,
  traps: [
    {
      titleTh: "กับดัก 1 · เก็บ ModelMessage[] ลง Database แทน UIMessage[]",
      detailTh: "convertToModelMessages() เป็นการแปลงทางเดียวแบบสูญเสียข้อมูล (Lossy) ที่ตัดสถานะ Tool Card, การอนุมัติ และ Citation ทิ้ง — ต้องเก็บ UIMessage[] ใน PostgreSQL JSONB ผ่าน onFinish เสมอ",
    },
    {
      titleTh: "กับดัก 2 · สั่งแยกสิทธิ์ผู้ใช้ใน System Prompt (Confused Deputy)",
      detailTh: "Prompt Injection ทะลุคำสั่ง System Prompt ได้เสมอ ต้องดึง userId/tenantId จาก Session ฝั่ง Server ฉีดผ่าน prepareCall และบังคับใน Tool + PostgreSQL SET LOCAL",
    },
    {
      titleTh: "กับดัก 3 · ลืมตั้ง stopWhen ทำให้เจอลิมิตค่าเริ่มต้นที่ต่างกัน",
      detailTh: "streamText เดี่ยวๆ หยุดที่ 1 รอบ (ไม่สรุปคำตอบหลังเรียก Tool) ขณะที่ ToolLoopAgent ค่าเริ่มต้นคือ 20 รอบ (เสี่ยงเผางบ) ต้องระบุ stopWhen: isStepCount(n) ทุกครั้ง",
    },
    {
      titleTh: "กับดัก 4 · ใช้ MCP State Handle เหมือน Bearer Token (SEP-2567)",
      detailTh: "Handle เป็นแค่ 'ชื่ออ้างอิง' ไม่ใช่บัตรผ่าน ต้องยืนยันตัวตนผู้เรียกและตรวจความเป็นเจ้าของซ้ำทุกครั้ง และห้ามเชื่อ Tool Annotation (เช่น readOnly) จาก Server ภายนอก",
    },
    {
      titleTh: "กับดัก 5 · เปิด Gemini background: true คู่กับ store: false",
      detailTh: "จะติด HTTP 400 ทันที เพราะโหมด Async ต้องการ store: true (เก็บข้อมูล 1–55 วัน ซึ่งขัดกับนโยบาย ZDR เข้มงวด)",
    },
  ],
  comparison: {
    titleTh: "เปรียบเทียบการตัดสินใจทางสถาปัตยกรรมหลักใน M7",
    headers: ["จุดตัดสินใจ", "ตัวเลือก A", "ตัวเลือก B"],
    rows: [
      ["กลยุทธ์ SDK", "Provider-Direct (75.2% npm): เข้าถึงฟีเจอร์ลึกของแต่ละค่ายทันที", "Vercel AI SDK v7 (20.4% = 5× LangChain): สตรีม UI, useChat, ToolLoopAgent, toolApproval ครบ"],
      ["Voice Transport", "UDP WebRTC: บังคับใช้บน Browser/Mobile กัน TCP Head-of-Line Blocking", "TCP WebSockets / SIP: ใช้เฉพาะฝั่ง Server-to-Server และระบบโทรศัพท์ IVR"],
      ["MCP Transport", "Stateless Streamable HTTP (2026-07-28): สเกลแนวนอนหลัง Load Balancer ได้", "Legacy HTTP+SSE (Mcp-Session-Id): ตกรุ่นและพังบน Serverless"],
    ],
  },
  securityAndCaveatsTh: [
    "MCP OAuth Mix-Up Defense (RFC 9207): ตรวจสอบค่า iss ที่ส่งกลับให้ตรงกับ Authorization Server ทุกครั้งก่อนแลก Token และใช้ CIMD HTTPS Metadata URL แทน Dynamic Client Registration (RFC 7591)",
    "Voice Race Conditions: เมื่อผู้ใช้พูดแทรกกลางประโยค Tool ที่รันค้างอยู่อาจตอบช้าแล้วพูดแทรกทับรอบใหม่ ต้องแท็ก turnId และทิ้งผลลัพธ์ของรอบเก่าทั้งหมด",
    "M5 → M7 → M8 Handoff: ประกอบ DESIGN.md tokens และ Component แจ้งเตือน EU AI Act Art. 50 / C2PA จาก M5 ลงในแอป M7 ให้พร้อมสำหรับการตรวจใน M8",
  ],
  drillsTh: [
    "สร้าง Next.js SSE Route Handler ที่สลับ Provider ได้ด้วย AI SDK v7",
    "สร้างการ์ด Approve/Reject แบบ Interactive พร้อมตรวจลายเซ็น HMAC ฝั่ง Server",
    "พัฒนา Stateless MCP Server (2026-07-28) ที่มี server/discover และ SEP-2567 Cursor Handle",
  ],
  milestone: {
    id: "milestone-5",
    code: "Milestone 5",
    titleTh: "Full-Stack Multi-Tool AI Developer Workspace",
    deliverableTh:
      "แอป Next.js/TypeScript เต็มรูปแบบที่เก็บประวัติ UIMessage JSONB, แสดง Generative UI Cards (สไตล์ DESIGN.md + ป้าย C2PA จาก M5), รัน ToolLoopAgent เชื่อม M3 Hybrid RAG + M6 Governed SQL + Stateless MCP 2026-07-28 Server ผ่านด่าน toolApproval และ BFF Secret Isolation",
    passRubricTh: "SSE Streaming แยก UIMessage/ModelMessage, รองรับ Stateless MCP 2026-07-28 และซ่อน API Key ฝั่ง Server 100%",
    distinctionRubricTh: "รัน Stateless MCP หลายโหนดหลัง Proxy ได้, ใช้ RFC 9207/CIMD OAuth, ตรวจ HMAC บน toolApproval และรองรับ Files API",
  },
  openGapsTh: [
    "ชื่อโมเดลเสียงยังไม่นิ่งในเอกสาร (OpenAI: gpt-live-1 / 1.1 / gpt-realtime-2 / 2.1 · Google: gemini-3.8-live vs Gemini 4 Live) — ให้ย้ายชื่อโมเดลทั้งหมดไว้ใน .env",
    "ผลทดสอบความเร็วเสียงที่ว่า OpenAI เร็วกว่า Gemini 8× เทียบคนละโปรโตคอล (UDP WebRTC vs TCP WebSockets)",
    "สถานะ Interactions API (M1 ระบุ GA vs M7 ระบุ v1beta) และข้อจำกัด background: true ที่ปฏิเสธไฟล์ภาพ/เสียงในบาง Slug",
    "ตรวจสอบความครบถ้วนของ @modelcontextprotocol/sdk รุ่นล่าสุดเทียบกับ JSON Schema ของสเปก 2026-07-28",
  ],
  references: [
    { label: "Vercel AI SDK — Introduction & Streaming", url: "https://ai-sdk.dev/docs/introduction", groupTh: "AI SDK" },
    { label: "MCP 2026-07-28 Specification & Changelog", url: "https://modelcontextprotocol.io/specification/2026-07-28", groupTh: "MCP Spec" },
    { label: "Google GenAI JS SDK (@google/genai)", url: "https://github.com/googleapis/js-genai", groupTh: "Provider SDKs" },
    { label: "OpenAI Node SDK & Agents JS", url: "https://openai.github.io/openai-agents-js/", groupTh: "Provider SDKs" },
    { label: "Anthropic — Building Effective Agents (ACI)", url: "https://www.anthropic.com/research/building-effective-agents", groupTh: "ACI Design" },
    { label: "Zentor — JS AI SDK Landscape 2026", url: "https://zentor.ai/blog/ai-sdk-wars-npm-2026", groupTh: "Telemetry" },
  ],
};
