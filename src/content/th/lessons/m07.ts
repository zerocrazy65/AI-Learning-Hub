import type { LessonDeepDive } from "../types";

export const M07_LESSONS: Record<string, LessonDeepDive> = {
  "m07-l1": {
    whyItMattersTh:
      "การสร้างแอป AI แบบ Production ไม่ใช่การเอา API Key ไปแปะใน Frontend แล้วสั่งยิงตรง แต่ต้องแยกขอบเขตความไว้วางใจ (Four-Zone BFF) และอัปเกรดมาใช้ API รุ่นใหม่ของ Vercel AI SDK v7 เพื่อให้พร้อมสำหรับ Streaming และ Agent Loop",
    sections: [
      {
        headingTh: "1. สถาปัตยกรรม Four-Zone BFF & ความปลอดภัย API Key",
        bodyTh:
          "แบ่งระบบออกเป็น 4 โซนชัดเจน: Zone 1 (Browser Client — ห้ามมี API Key เด็ดขาด) คุยผ่าน SSE/POST เข้ามาที่ Zone 2 (Next.js App Router BFF ที่ตรวจ Session Auth และคืน HTTP 401 ทันทีหากไม่ยืนยันตัวตน) เพื่อเชื่อมต่อไปยัง Zone 3 (PostgreSQL) และ Zone 4 (Frontier LLM APIs + Stateless MCP Servers)",
      },
      {
        headingTh: "2. สรุปการย้ายจาก Vercel AI SDK v6 → v7 (STACK-LOCK)",
        bodyTh:
          "AI SDK v7 ปรับชื่อและรูปแบบ API สำคัญหลายจุดเพื่อให้เป็นมาตรฐานเดียวกันทั้งแอป:",
        bulletsTh: [
          "Structured Streaming: เปลี่ยนจาก streamObject()/generateObject() → streamText({ output: Output.object({ schema }) })",
          "Human-in-the-Loop Gate: เปลี่ยนจาก needsApproval: true (ราย Tool) → toolApproval (รวมศูนย์ระดับ Loop)",
          "เพดานรอบ & ชื่อฟิลด์: stepCountIs(n) → isStepCount(n), system → instructions, isToolOrDynamicToolUIPart() → isToolUIPart() และ DurableAgent → WorkflowAgent ('use workflow')",
        ],
      },
    ],
    codeExample: {
      titleTh: "โครงสร้าง Route Handler (Zone 2 BFF) ที่ตรวจ Auth ก่อนเรียก AI SDK v7",
      lang: "typescript",
      code: `import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";

export async function POST(req: Request) {
  const user = await getVerifiedSessionUser(req);
  if (!user) return new Response("Unauthorized", { status: 401 });

  const { messages } = await req.json();
  const result = streamText({
    model: openai(process.env.MODEL_CHAT ?? "gpt-6-sol"),
    instructions: "ตอบคำถามวิศวกรรมซอฟต์แวร์อย่างกระชับและอ้างอิงแหล่งข้อมูล",
    messages,
  });
  return result.toUIMessageStreamResponse();
}`,
    },
    doListTh: [
      "แยก Browser Client ออกจาก Server BFF อย่างเด็ดขาด และตรวจ Session Auth ทุก Route Handler",
      "ยึด API ของ Vercel AI SDK v7 (instructions, Output.object, isStepCount, toolApproval)",
    ],
    dontListTh: [
      "ห้ามตั้งชื่อตัวแปร API Key ขึ้นต้นด้วย NEXT_PUBLIC_ เด็ดขาด",
      "อย่าใช้ API เก่าของ v6 (streamObject, needsApproval) ปนกับ v7 ในโค้ดเบสใหม่",
    ],
    keyTakeawayTh:
      "Four-Zone BFF + AI SDK v7 คือฐานรากที่ปลอดภัยสำหรับแอป AI เต็มรูปแบบ — ไม่มี Key ในเบราว์เซอร์ และรองรับการสลับโมเดลได้ทันที",
  },

  "m07-l2": {
    whyItMattersTh:
      "แอป AI ที่ดีไม่ได้แสดงแค่กล่องแชตข้อความยาวๆ แต่สตรีม UI Component จริง (เช่น การ์ดอ้างอิงเอกสาร, ตาราง SQL, กราฟ) ระหว่างที่โมเดลกำลังคิด แต่ถ้าเก็บประวัติแชตผิดรูปแบบ UI เหล่านั้นจะหายเกลี้ยงทันทีที่ผู้ใช้กดรีเฟรชหน้าเว็บ!",
    sections: [
      {
        headingTh: "1. กฎเหล็ก: บันทึก Canonical UIMessage[] ไม่ใช่ ModelMessage[]",
        bodyTh:
          "ฟังก์ชัน convertToModelMessages() เป็นการแปลงทางเดียวแบบสูญเสียข้อมูล (Lossy One-Way Conversion) ที่จะตัดสถานะของการ์ด Tool, ประวัติการอนุมัติ HITL และ Citation ออกไป ดังนั้นคุณต้องบันทึก UIMessage[] (ที่มี parts: UIMessagePart[]) ลงคอลัมน์ JSONB ใน PostgreSQL ภายใน callback onFinish ของ toUIMessageStreamResponse() เสมอ",
      },
      {
        headingTh: "2. Generative UI Streaming & useChat Transports",
        bodyTh:
          "ใน AI SDK v7 การส่งข้อมูลของ useChat ถูกแยกออกเป็น Transport (DefaultChatTransport, DirectChatTransport, AbstractChat + experimental_throttle เพื่อลดอาการกระตุกตอนสตรีมเร็วๆ) และเมื่อโมเดลเริ่มเรียก Tool สถานะจะไหลจาก input-streaming → output-available ให้ React เรนเดอร์การ์ด Generative UI แบบ Typed ด้วย isToolUIPart() ได้ทันที",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการเรนเดอร์ Generative UI Card จาก UIMessage parts ด้วย isToolUIPart()",
      lang: "tsx",
      code: `import { isToolUIPart } from "ai";

export function MessagePartRenderer({ part }: { part: any }) {
  if (part.type === "text") return <p className="leading-relaxed">{part.text}</p>;
  if (isToolUIPart(part) && part.state === "output-available") {
    return (
      <div className="rounded-xl border border-line bg-surface p-4 text-xs">
        <p className="font-mono font-semibold text-teal">Tool Result: {part.toolName}</p>
        <pre className="mt-2 overflow-x-auto">{JSON.stringify(part.output, null, 2)}</pre>
      </div>
    );
  }
  return null;
}`,
    },
    doListTh: [
      "บันทึก UIMessage[] ลง PostgreSQL JSONB ใน onFinish เพื่อรักษาสถานะ Generative UI หลังรีเฟรช",
      "ใช้ isToolUIPart() และ experimental_throttle เพื่อให้การสตรีมการ์ด UI ลื่นไหลบนมือถือ",
    ],
    dontListTh: [
      "ห้ามเก็บเฉพาะ ModelMessage[] ลงฐานข้อมูลหากแอปมีการ์ด Tool หรือ Citation UI",
      "อย่าโยน JSON ดิบของ Tool ให้ผู้ใช้ดูโดยไม่มี Component แสดงผลที่อ่านง่าย",
    ],
    keyTakeawayTh:
      "เก็บ UIMessage[] เป็นแหล่งความจริงใน PostgreSQL JSONB แล้วค่อยแปลงเป็น ModelMessage[] เฉพาะตอนส่งเข้า LLM เพื่อไม่ให้ Generative UI พังหลังรีเฟรช",
  },

  "m07-l3": {
    whyItMattersTh:
      "เมื่อแอปมีหลายเครื่องมือ (RAG, SQL, MCP) คุณต้องสร้าง Agent ที่นำกลับมาใช้ซ้ำได้ ปลอดภัยจากปัญหา Confused Deputy (หลอกให้ดึงข้อมูลคนอื่น) และออกแบบ Tool Schema ให้โมเดลเรียกผิดได้ยากที่สุด",
    sections: [
      {
        headingTh: "1. ToolLoopAgent, prepareCall & กับดัก Step Limits",
        bodyTh:
          "ToolLoopAgent ช่วยรวมศูนย์การตั้งค่า Agent โดยรับบริบทที่ยืนยันตัวตนจากเซิร์ฟเวอร์ (userId, tenantId) ผ่าน callOptionsSchema + prepareCall โดยไม่ไปแก้ไข Static Tool Prefix (จึงไม่ทำลาย Prompt Cache!)",
        bulletsTh: [
          "กับดัก Step Limit ที่ต่างกัน: streamText เดี่ยวๆ มีค่าเริ่มต้นแค่ 1 step (เรียก Tool เสร็จแล้วหยุดเลยไม่สรุปคำตอบ!) ส่วน ToolLoopAgent มีค่าเริ่มต้นถึง 20 steps (เสี่ยงวนลูปผลาญงบ) ต้องระบุ stopWhen: isStepCount(n) เสมอ",
        ],
      },
      {
        headingTh: "2. Anthropic ACI (Agent-Computer Interface) Poka-Yoke Design",
        bodyTh:
          "ออกแบบเครื่องมือให้เหมือนออกแบบ UI ให้โปรแกรมเมอร์มือใหม่ใช้งาน: ใช้ Zod Enum แทน String กว้างๆ, บังคับ Absolute Path, เปิด strict: true ราย Tool, เขียนคำอธิบายพารามิเตอร์ให้ชัดเจน และคืน Error เป็น JSON ที่มีโครงสร้างพร้อมคำแนะนำการแก้ไข (หรือใช้ repairToolCall) เพื่อให้โมเดลแก้ตัวเองได้ในรอบถัดไป",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการฉีด tenantId ที่ยืนยันจากเซิร์ฟเวอร์เข้า ToolLoopAgent (ไม่ให้ LLM กรอกเอง)",
      lang: "typescript",
      code: `import { z } from "zod";

// สังเกต: ไม่มี tenantId ใน Zod schema ที่ LLM มองเห็น!
// tenantId ต้องมาจาก Server Session ผ่าน prepareCall / closure เท่านั้น
export function createScopedSearchTool(verifiedTenantId: string) {
  return {
    description: "ค้นหาเอกสารภายในองค์กรด้วย Hybrid RAG",
    inputSchema: z.object({
      query: z.string().min(3).describe("คำค้นหาภาษาไทยหรืออังกฤษ"),
      limit: z.number().int().min(1).max(10).default(5),
    }),
    execute: async ({ query, limit }: { query: string; limit: number }) => {
      return runTenantHybridSearch(verifiedTenantId, query, limit);
    },
  };
}`,
    },
    doListTh: [
      "ระบุ stopWhen: isStepCount(n) ให้ชัดเจนทุกครั้งที่สร้าง Agent Loop",
      "ฉีด userId/tenantId จาก Server Session เท่านั้น ห้ามปล่อยให้ LLM ส่งเข้ามาใน Tool Arguments",
    ],
    dontListTh: [
      "อย่าไว้ใจ System Prompt ให้ทำหน้าที่แยกสิทธิ์ผู้ใช้แทน Server Auth (Confused Deputy)",
      "อย่าสร้าง Tool ที่รับพารามิเตอร์คลุมเครือจนโมเดลเดาผิดบ่อย",
    ],
    keyTakeawayTh:
      "ออกแบบ Tool แบบ Poka-Yoke (เรียกผิดยาก), ฉีดสิทธิ์จากเซิร์ฟเวอร์เสมอ และกำหนด stopWhen: isStepCount(n) ทุกครั้ง",
  },

  "m07-l4": {
    whyItMattersTh:
      "เมื่อ Agent ต้องการทำคำสั่งที่มีผลกระทบจริง (เช่น ส่งอีเมล, ลบข้อมูล, สั่ง Deploy) แอปต้องหยุดรอคนกดอนุมัติอย่างปลอดภัย ป้องกันการปลอมคำขออนุมัติซ้ำ (Replay Attack) และทำงานต่อได้แม้ผู้ใช้ปิดหน้าจอไประหว่างรอ",
    sections: [
      {
        headingTh: "1. Centralized toolApproval & การป้องกัน Replay ด้วย HMAC",
        bodyTh:
          "AI SDK v7 รวมศูนย์การอนุมัติไว้ที่ toolApproval ('user-approval' | 'approved' | 'denied') แทน needsApproval ราย Tool เมื่อถึงคำสั่งสำคัญ เซิร์ฟเวอร์จะสตรีม tool-approval-request ให้ UI แสดงปุ่มอนุมัติ/ปฏิเสธแล้วส่งกลับด้วย addToolApprovalResponse() แต่ฝั่งเซิร์ฟเวอร์ต้องตรวจลายเซ็น HMAC ที่ผูก approvalId + callId + toolName + args เพื่อกันผู้ใช้ดัดแปลง Argument ก่อนส่งกลับมาอนุมัติ!",
      },
      {
        headingTh: "2. Durable Execution ด้วย WorkflowAgent & Gemini Background",
        bodyTh:
          "สำหรับงานที่รันยาวเกิน Timeout ของ HTTP ปกติ ให้ใช้ WorkflowAgent ('use workflow') จาก Workflow DevKit เพื่อทำ Durable Execution ที่พัก-ฟื้นสถานะได้อัตโนมัติ หรือใช้ Gemini background: true ร่วมกับ last_event_id เพื่อต่อสตรีม SSE ใหม่ได้ (ข้อควรระวัง: Gemini background: true บังคับต้องเปิด store: true หากส่งคู่ store: false จะคืน HTTP 400)",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการสร้างและตรวจลายเซ็น HMAC สำหรับ HITL Tool Approval",
      lang: "typescript",
      code: `import { createHmac, timingSafeEqual } from "node:crypto";

export function signApprovalPayload(payload: {
  approvalId: string;
  callId: string;
  toolName: string;
  argsJson: string;
}) {
  const data = \`\${payload.approvalId}:\${payload.callId}:\${payload.toolName}:\${payload.argsJson}\`;
  return createHmac("sha256", process.env.APPROVAL_HMAC_SECRET!).update(data).digest("hex");
}

export function verifyApprovalSignature(expectedHex: string, receivedHex: string): boolean {
  const a = Buffer.from(expectedHex, "hex");
  const b = Buffer.from(receivedHex, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}`,
    },
    doListTh: [
      "ใช้ toolApproval แบบรวมศูนย์พร้อมตรวจ HMAC ผูกกับชื่อ Tool และ Arguments จริง",
      "ใช้ WorkflowAgent สำหรับงาน Agent ที่ต้องรันยาวหรือรอการอนุมัติข้ามเวลา",
    ],
    dontListTh: [
      "ห้ามเชื่อ approval response จาก Browser โดยไม่ตรวจว่า Arguments ไม่ถูกแก้ไขกลางทาง",
      "ห้ามเปิด Gemini background: true พร้อม store: false (จะเจอ HTTP 400)",
    ],
    keyTakeawayTh:
      "HITL ที่ปลอดภัยระดับโปรดักชันต้องเซ็นกำกับคำขออนุมัติด้วย HMAC และใช้ Durable Execution (WorkflowAgent) รองรับงานที่รันยาว",
  },

  "m07-l5": {
    whyItMattersTh:
      "MCP รุ่นเก่า (HTTP+SSE + Mcp-Session-Id) พังทันทีเมื่อนำไปวางหลัง Load Balancer หรือ Serverless เพราะติดสถานะอยู่ใน RAM ของเครื่องเดียว สเปก MCP 2026-07-28 ยกเครื่องใหม่เป็น Stateless Streamable HTTP เพื่อให้ขยายสเกลแนวนอนได้จริง",
    sections: [
      {
        headingTh: "1. สิ่งที่เปลี่ยนในมาตรฐาน Stateless MCP 2026-07-28",
        bodyTh:
          "โปรโตคอลใหม่ตัดสถานะเซสชันฝั่งเซิร์ฟเวอร์ทิ้งทั้งหมด (เลิกใช้ Mcp-Session-Id, initialize, ping และยกเลิก HTTP+SSE / Roots / Sampling / Logging เดิม):",
        bulletsTh: [
          "Stateless Streamable HTTP POST: ระบุเวอร์ชันผ่าน _meta['io.modelcontextprotocol/protocolVersion'] และส่ง Header Mcp-Method / Mcp-Name เพื่อให้ API Gateway Route ได้ง่าย",
          "server/discover: คืนความสามารถของเซิร์ฟเวอร์แบบ CacheableResult (ttlMs, cacheScope) ลด Request ซ้ำซ้อน",
          "SEP-2567 Opaque State Handles: หากต้องจำตำแหน่ง Cursor หรือ Pagination เซิร์ฟเวอร์จะออก Handle ที่ผูกกับฐานข้อมูล — ข้อควรระวัง: State Handle เป็นแค่ 'ชื่ออ้างอิง' ไม่ใช่ Bearer Token! ต้องตรวจ Auth และความเป็นเจ้าของทุกครั้งที่เรียกใช้",
        ],
      },
      {
        headingTh: "2. ความปลอดภัย OAuth RFC 9207 & CIMD",
        bodyTh:
          "ป้องกันการโจมตี OAuth Mix-Up ด้วยการตรวจค่า iss claim ตาม RFC 9207 ก่อนแลกโค้ดเสมอ และใช้ Client ID Metadata Documents (CIMD) ผ่าน HTTPS URL แทน Dynamic Client Registration (RFC 7591) ที่เลิกแนะนำแล้ว รวมถึงห้ามเชื่อ Annotation อย่าง readOnly จาก MCP Server ภายนอกโดยไม่ตรวจสอบเอง",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการตอบกลับ server/discover และตรวจสิทธิ์ SEP-2567 Handle ใน Stateless MCP",
      lang: "typescript",
      code: `export async function handleStatelessMcpPost(req: Request) {
  const caller = await verifyOAuthBearerAndIssuer(req); // ตรวจ RFC 9207 iss
  if (!caller) return new Response("Unauthorized", { status: 401 });

  const body = await req.json();
  if (body.method === "server/discover") {
    return Response.json({
      jsonrpc: "2.0",
      id: body.id,
      result: {
        tools: [{ name: "query_docs", description: "Search tenant docs" }],
        cacheScope: "tenant",
        ttlMs: 300_000,
      },
    });
  }
  // ทุก SEP-2567 state handle ต้องตรวจ ownership กับ caller.tenantId ใหม่เสมอ
  return Response.json({ jsonrpc: "2.0", id: body.id, result: { ok: true } });
}`,
    },
    doListTh: [
      "พัฒนา MCP Server ใหม่ทั้งหมดบน Stateless Streamable HTTP (2026-07-28) เพื่อให้สเกลหลัง Load Balancer ได้",
      "ตรวจสิทธิ์ผู้เรียกและ Ownership ของ SEP-2567 State Handle ใหม่ทุก Request",
    ],
    dontListTh: [
      "อย่าสร้าง MCP Server ใหม่ด้วย HTTP+SSE หรือ Mcp-Session-Id แบบเดิม",
      "อย่าใช้ State Handle แทน Authentication Token และอย่าไว้ใจ readOnly annotation จากบุคคลที่สาม",
    ],
    keyTakeawayTh:
      "MCP 2026-07-28 ทำให้ MCP Server ไร้สถานะและสเกลได้เหมือน REST API ทั่วไป พร้อมความปลอดภัยระดับองค์กรด้วย RFC 9207 และ CIMD",
  },

  "m07-l6": {
    whyItMattersTh:
      "การส่งไฟล์ภาพ/PDF ด้วย Base64 ใน JSON ทำให้ขนาด Payload บวมขึ้น ~33% และทำลาย Prompt Cache ส่วนงานเสียงโต้ตอบแบบเรียลไทม์ (Voice) หากใช้โปรโตคอลผิดหรือลืมจัดการจังหวะพูดแทรก (Barge-in) แอปจะกระตุกและสั่งรัน Tool พลาดซ้ำซ้อน",
    sections: [
      {
        headingTh: "1. Multimodal Files API Routing & Caching",
        bodyTh:
          "แทนที่จะแปะ Base64 ลง JSON ให้ส่งไฟล์ผ่าน Files API ตามเกณฑ์ของแต่ละค่าย และวาง File URI ที่นิ่งไว้ *ก่อน* ข้อความคำถามเสมอเพื่อรับส่วนลด Prompt Cache 95%:",
        bulletsTh: [
          "Google Gemini Files API: รองรับ 2 GB/ไฟล์ (เก็บ 48 ชม.) ใช้เมื่อ Request >100 MB หรือ PDF >50 MB",
          "OpenAI Files API: สลับจาก Inline มาใช้ Files API เมื่อเกิน 10 MiB (รองรับสูงสุด 512 MB)",
          "Anthropic: ใช้ toFile() พร้อมกำหนด expires_in_seconds ตามอายุงาน",
        ],
      },
      {
        headingTh: "2. Realtime Voice: UDP WebRTC, Ephemeral Token & Barge-In State Machine",
        bodyTh:
          "สำหรับ Browser และมือถือต้องใช้ UDP WebRTC เท่านั้น (มีระบบตัดเสียงสะท้อน AEC, Jitter Buffer และไม่ติดปัญหา TCP Head-of-Line Blocking เหมือน WebSocket ซึ่งเหมาะกับ Server-to-Server/IVR มากกว่า) โดยขอ Ephemeral Token 4 ขั้นผ่าน BFF แล้วคุมจังหวะพูดแทรกด้วย State Machine 4 สถานะ (LISTENING → SPEAKING → BARGE_IN → RECOVERING) พร้อมผูก turnId / idempotencyKey เพื่อทิ้งผลลัพธ์ของ Tool เก่าที่ค้างอยู่เมื่อผู้ใช้เปลี่ยนใจพูดแทรก",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการตัดผลลัพธ์ Tool ที่ตกรุ่นเมื่อผู้ใช้พูดแทรก (Barge-In Guard)",
      lang: "typescript",
      code: `let activeTurnId = 0;

export function onUserBargeIn() {
  activeTurnId += 1; // ขยับรอบทันทีเพื่อยกเลิกคำตอบที่ยังค้างอยู่ในอากาศ
}

export async function runVoiceTool(turnId: number, fn: () => Promise<string>) {
  const result = await fn();
  if (turnId !== activeTurnId) {
    return null; // ทิ้งผลลัพธ์เก่าอย่างปลอดภัย ป้องกันเสียง AI พูดแทรกคำสั่งใหม่
  }
  return result;
}`,
    },
    doListTh: [
      "ใช้ Files API สำหรับไฟล์ขนาดใหญ่ และวาง File URI ไว้ด้านบนสุดก่อน Prompt เพื่อคง Cache Hit",
      "ใช้ UDP WebRTC + Ephemeral Token จาก BFF และผูก turnId กัน Race Condition เวลาผู้ใช้พูดแทรก",
    ],
    dontListTh: [
      "อย่าส่งไฟล์ PDF/วิดีโอขนาดใหญ่เป็น Base64 ใน JSON Body",
      "อย่าเก็บชื่อโมเดล Voice แบบ Hardcode (slug เปลี่ยนบ่อย — แยกไว้ใน .env เสมอ)",
    ],
    keyTakeawayTh:
      "ใช้ Files API ลดภาระ Base64 และใช้ UDP WebRTC + turnId Guard เพื่อสร้างประสบการณ์ Multimodal & Voice ที่ลื่นไหลไร้ Race Condition",
  },
};
