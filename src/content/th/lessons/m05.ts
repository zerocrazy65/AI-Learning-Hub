import type { LessonDeepDive } from "../types";

export const M05_LESSONS: Record<string, LessonDeepDive> = {
  "m05-l1": {
    whyItMattersTh:
      "การส่งภาพแคปหน้าจอให้ AI ช่วยเขียนโค้ด UI มักได้ผลลัพธ์ที่สีเพี้ยน ฟอนต์ผิด และไม่ใช้ Design System ของทีม Figma MCP + Code Connect v2 + DESIGN.md ช่วยให้ Agent อ่าน Token และโครงสร้าง Component จริงจาก Figma ได้โดยตรง",
    sections: [
      {
        headingTh: "1. Figma Remote MCP vs. Desktop MCP & โควตาการใช้งาน",
        bodyTh:
          "Figma เปิดให้บริการ MCP 2 รูปแบบสำหรับนักพัฒนาเว็บ โดยต้องระวังทั้งเรื่องสิทธิ์และ Token Overhead:",
        bulletsTh: [
          "Remote MCP (https://mcp.figma.com/mcp, Streamable HTTP): มี 36 Tools (20 Read / 16 Write + create_design_system_rules) เชื่อมผ่าน OAuth (โควตา: Starter 20/เดือน, View/Collab 6/เดือน, Dev/Full 200–600/วัน)",
          "Desktop MCP (127.0.0.1:3845/mcp): มี 12 Tools (10 Read / 2 Write) ทำงานตามเฟรมที่กำลังเลือกอยู่ในแอป Figma Desktop",
          "กับดัก Token Bloat: การโหลด Tool Declaration ของ Figma MCP ทั้งหมดกิน ~18.9K Tokens ตั้งแต่ยังไม่เริ่มดึงเฟรม! ควรชี้ URL ไปที่ Component Node เฉพาะจุดและจัด Auto Layout ให้สะอาดก่อนเสมอ",
        ],
      },
      {
        headingTh: "2. แปลง Design Variables → Tailwind v4 + Code Connect v2 + DESIGN.md",
        bodyTh:
          "ใช้ get_variable_defs เพื่อดึงสี ระยะห่าง และฟอนต์จาก Figma มาสร้างเป็น CSS Custom Properties ใน Tailwind v4, ผูก Component จริงผ่าน Code Connect v2 (*.figma.ts) เพื่อให้ Agent เรียกใช้ปุ่มและการ์ดของทีมแทนการเขียน <div> ซ้ำ และเขียนกฎเหล็กไว้ใน DESIGN.md",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการผูก Figma Variables เข้ากับ Tailwind v4 @theme ใน globals.css",
      lang: "css",
      code: `:root {
  --bg-canvas: #f4f7f6;
  --ink-primary: #151b1e;
  --accent-primary: #0f766e;
}

@theme inline {
  --color-canvas: var(--bg-canvas);
  --color-ink: var(--ink-primary);
  --color-teal: var(--accent-primary);
}`,
    },
    doListTh: [
      "ส่งลิงก์เฉพาะ Component Node ที่จัด Auto Layout เรียบร้อยแล้วให้ Figma MCP",
      "เชื่อม Design Tokens ลง DESIGN.md และ Code Connect v2 เพื่อให้ Agent ใช้ Component ของทีมจริง",
    ],
    dontListTh: [
      "อย่าส่งทั้งหน้า Canvas ขนาดใหญ่ที่มี Detached Components เกลื่อนให้ AI อ่าน",
      "อย่าลืมว่า Figma Remote OAuth เข้าถึงได้ทุกไฟล์ที่บัญชีนั้นมองเห็น ควรแยกสิทธิ์การเขียนไปบน Branch",
    ],
    keyTakeawayTh:
      "Figma MCP + Code Connect v2 + DESIGN.md เปลี่ยนการแปลงดีไซน์เป็นโค้ดจากการเดาสีด้วยตา มาเป็นการดึง Design Token และ Component จริงแบบแม่นยำ",
  },

  "m05-l2": {
    whyItMattersTh:
      "AI Coding Agent มักสร้างหน้าเว็บแนว 'AI Slop' (พื้นหลังม่วงนีออน การ์ดซ้อนการ์ด ตัวอักษรจาง) แล้วชมงานตัวเองว่าสวยแล้ว การแยกตัวตรวจคุณภาพภาพ (Visual QA Evaluator) คู่กับ Playwright ช่วยดักและแก้งานให้ได้มาตรฐานระดับโปรดักชัน",
    sections: [
      {
        headingTh: "1. Generator / Evaluator Separation & เกณฑ์ 4 ด้านจาก Anthropic",
        bodyTh:
          "การให้โมเดลตัวเดียวทั้งเขียน UI และตรวจความสวยงามจะติดอาการเข้าข้างตัวเอง (Leniency Bias) จึงต้องแยกโมเดล Evaluator ออกมาจับภาพหน้าจอจริงจาก Playwright เทียบกับ get_screenshot ของ Figma โดยใช้เกณฑ์ 4 ข้อของ Anthropic ที่ให้น้ำหนัก Design Quality และ Originality สูงกว่า Craft และ Functionality เพื่อกำจัดหน้าตา AI Slop",
      },
      {
        headingTh: "2. Bidirectional Flow (เขียนกลับเข้า Figma) และกับดัก use_figma",
        bodyTh:
          "หากต้องการส่ง UI จากโค้ดกลับไปอัปเดต Figma (เช่นผ่าน use_figma หรือ send_code_to_figma Code Layers) ต้องสร้าง Branch แยกด้วย create_branch เสมอและจำกัดขนาด Payload ≤ 20 KB ข้อควรระวังจากการตรวจสอบอิสระ: เครื่องมือ use_figma อาจหายไปจาก MCP tools/list เป็นบางช่วง จึงควรตรวจสอบ tools/list ตอน Runtime และ Fallback กลับไปใช้ get_design_context แบบอ่านอย่างเดียว",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างสคริปต์ตรวจเช็ก Horizontal Overflow บนมือถือ 390px ใน Playwright",
      lang: "typescript",
      code: `import { test, expect } from "@playwright/test";

test("mobile 390px has zero horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://localhost:3000/modules/01-ai-fundamentals");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  expect(overflow).toBe(false);
});`,
    },
    doListTh: [
      "แยกโมเดล Evaluator ออกจากตัวสร้างโค้ด และตรวจภาพจริงผ่าน Playwright ทั้ง Desktop และ Mobile",
      "แยกการเขียนกลับเข้า Figma ไปทำบน create_branch เสมอ",
    ],
    dontListTh: [
      "อย่าเชื่อคำยืนยันของ Coding Agent ว่า 'UI สวยและ Responsive แล้ว' โดยไม่ตรวจ DOM/Viewport จริง",
      "อย่าสมมติว่า use_figma จะพร้อมใช้งานตลอดเวลาโดยไม่เช็ก tools/list",
    ],
    keyTakeawayTh:
      "กำจัด AI Slop ด้วยการแยก Evaluator LLM ตรวจภาพจริงจาก Playwright ตามเกณฑ์ Design Quality & Originality",
  },

  "m05-l3": {
    whyItMattersTh:
      "เว็บแอปสมัยใหม่สามารถสร้างภาพประกอบ แก้ไขเฉพาะจุด และสร้างไอคอน SVG ที่แก้ใน DOM ได้จริงผ่าน API แต่แต่ละค่ายมีจุดแข็งและกับดักค่าใช้จ่ายแฝงที่ต่างกันมาก",
    sections: [
      {
        headingTh: "1. เปรียบเทียบ Image & Vector APIs ปลายปี 2026",
        bodyTh:
          "โมเดลรุ่นเก่าอย่าง dall-e-2/3, gpt-image-1, 1-mini และ 1.5 ถูกปลดระวางแล้ว (และ gpt-image-2 จะปิด 10 ก.พ. 2027) มาตรฐานปัจจุบันแบ่งตามลักษณะงาน:",
        bulletsTh: [
          "OpenAI gpt-image-2.6-sunburst (ละเอียดสูง) & flare (~6 วินาที): เด่นเรื่อง Progressive SSE Streaming (partial_images 0–3 เฟรม) และแก้ภาพด้วย PNG Markup Overlays บน /v1/images/edits (ห้ามใช้คู่กับ Alpha Mask)",
          "Google gemini-3-pro-image (Nano Banana Pro 4K): เด่นเรื่องความคมชัด 4K, อ้างอิงภาพได้ถึง 14 ภาพ (Reference Consistency) และพิมพ์ตัวอักษรหลายภาษาได้แม่นยำ (มีรุ่น draft gemini-nano-banana-2.1)",
          "Recraft (recraftv3 / recraftv4_pro): เด่นเรื่องการสร้าง XML <svg> แท้ๆ (vector_illustration, ~$0.08/ภาพ) ที่ปรับสี/ขนาดใน DOM ได้จริง ต่างจาก FLUX.1 Schnell (~$0.003/ภาพ) ที่เป็นภาพ Raster",
        ],
      },
      {
        headingTh: "2. กับดักค่าใช้จ่ายแฝงของ gpt-image-2.6",
        bodyTh:
          "แม้อัตราค่า Output Token ตามป้ายของ gpt-image-2.6 จะอยู่ที่ $30/1M tokens เท่าเดิม แต่การเรนเดอร์ภาพ Draft คุณภาพต่ำ 1024×1024 ใช้ Output Token พุ่งจาก 196 tokens (ใน v2.5) เป็น ~823 tokens ซึ่งหมายถึงต้นทุนจริงสำหรับงาน Draft แพงขึ้นถึง 3.3× – 4.2×! จึงควรแยก Model Tier สำหรับ Draft ออกจาก Final Render เสมอ",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการเรียก Image API ฝั่ง Server Route Handler (ห้ามเรียกจาก Browser)",
      lang: "typescript",
      code: `// src/app/api/generate-illustration/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { prompt, format } = (await req.json()) as { prompt: string; format: "svg" | "raster" };
  // เลือก Engine ตามประเภทงาน: XML SVG ใช้ Recraft, งาน 4K/Typography ใช้ Gemini 3 Pro Image
  const provider = format === "svg" ? "recraftv4_pro" : "gemini-3-pro-image";
  return NextResponse.json({ provider, status: "queued", prompt });
}`,
    },
    doListTh: [
      "เรียก Media APIs ผ่าน Server Route Handler เท่านั้นเพื่อซ่อน API Key และคุม Moderation",
      "ใช้ Recraft เมื่อต้องการ SVG ที่ปรับแก้สี/Stroke ในโค้ดเว็บได้จริง",
    ],
    dontListTh: [
      "ห้ามใส่ API Key ของ OpenAI/Google/Recraft ใน Client React Bundle",
      "อย่าใช้ gpt-image-2.6 คุณภาพต่ำทำ Draft จำนวนมากโดยไม่คำนวณยอด Output Token ที่พุ่ง 3.3×–4.2×",
    ],
    keyTakeawayTh:
      "เลือก Media API ให้ตรงงาน: OpenAI 2.6 สำหรับ SSE Streaming, Gemini 3 Pro Image สำหรับ 4K/14-Ref และ Recraft สำหรับ XML SVG แท้",
  },

  "m05-l4": {
    whyItMattersTh:
      "วิดีโอและเสียงที่สร้างด้วย AI มีราคาแพงกว่าข้อความหลายสิบเท่า และหากไม่วางแผนลำดับความละเอียด (Resolution Tiering) คุณอาจเผาเงินหลายร้อยดอลลาร์ไปกับคลิปที่โทนไม่ตรงแบรนด์โดยไม่ได้เงินคืน",
    sections: [
      {
        headingTh: "1. กฎเหล็ก 'Draft-Low, Render-Once' ใน Video Pipelines",
        bodyTh:
          "ค่าเรนเดอร์วิดีโอขยายตัวแบบก้าวกระโดดตามความละเอียด เช่นบน gemini-omni-1.2-flash ราคาเริ่มต้นที่ $0.0232/วินาที (360p) → $0.0695/วินาที (720p — แพงขึ้น 3×) → $0.2085/วินาที (4K — แพงขึ้น 9×)",
        bulletsTh: [
          "กับดักการคืนเงิน (Billing Refunds): ทั้ง Veo 3.1 และ Gemini Omni จะคืนเงินเฉพาะคลิปที่ถูกบล็อกด้วย Safety Filter เท่านั้น แต่จะคิดเงินเต็มจำนวนสำหรับคลิปที่เรนเดอร์สำเร็จแต่ไม่ถูกใจแบรนด์! จึงต้อง Draft ทดสอบมุมกล้องและจังหวะที่ 360p ก่อนเสมอ แล้วค่อยเรนเดอร์ 4K รอบเดียว",
          "Veo 3.1 (~95.7s P50, เสียงซิงก์ในตัว) vs. gemini-omni-1.2-flash (3–15 วินาที Single-Take)",
        ],
      },
      {
        headingTh: "2. Audio / TTS Pipelines ปลายปี 2026",
        bodyTh:
          "สำหรับงานพากย์เสียงและเสียงประกอบในเว็บแอป สามารถใช้ gemini-3.8-flash-tts ผ่าน Endpoint /v1/audio/speech แบบ OpenAI-Compatible (จำกัด 8K input / 16K output และไม่รองรับ Tool Calls) หรือใช้ ElevenLabs Flows & Templates API สำหรับงานเสียงแบบมีเทมเพลต",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการคุมต้นทุน Video Generation แบบ 2 ขั้น (Draft 360p → Final 4K)",
      lang: "typescript",
      code: `type VideoStage = "draft" | "final";

export function buildVideoJobConfig(stage: VideoStage, prompt: string) {
  return {
    prompt,
    resolution: stage === "draft" ? "360p" : "4k",
    // คาดการณ์ราคาต่อวินาทีของ gemini-omni-1.2-flash (4K แพงกว่า 360p ถึง 9 เท่า)
    estimatedRatePerSecUSD: stage === "draft" ? 0.0232 : 0.2085,
    requireHumanApprovalBeforeRender: stage === "final",
  };
}`,
    },
    doListTh: [
      "บังคับ Draft ที่ 360p และให้คนอนุมัติ Storyboard/Motion ก่อนสั่งเรนเดอร์ 720p/4K",
      "ตรวจสอบราคาสดใน Console ทุกครั้ง (หมายเหตุ: Google ถอดแถวราคา Veo 3.1 ออกจากหน้าเอกสารเมื่อ 23 พ.ย. 2026)",
    ],
    dontListTh: [
      "อย่าสั่งเรนเดอร์ 4K ตั้งแต่ลอง Prompt รอบแรก",
      "อย่าส่ง Tool Definitions เข้าไปใน gemini-3.8-flash-tts เพราะ Endpoint นี้ไม่รองรับ Tool Calling",
    ],
    keyTakeawayTh:
      "คุมงบวิดีโอด้วยกฎ Draft 360p ก่อนเรนเดอร์ 4K รอบเดียว เพราะผู้ให้บริการไม่คืนเงินให้คลิปที่ผ่าน Safety แต่ไม่ผ่านใจแบรนด์",
  },

  "m05-l5": {
    whyItMattersTh:
      "ตั้งแต่เดือนสิงหาคม 2026 เป็นต้นมา การนำภาพหรือวิดีโอที่สร้างด้วย AI ขึ้นเว็บสาธารณะไม่ใช่แค่เรื่องความสวยงาม แต่มีข้อบังคับทางกฎหมายเรื่องลายน้ำดิจิทัล (C2PA / SynthID), การแจ้งเตือนผู้ใช้ (EU AI Act Art. 50) และขอบเขตลิขสิทธิ์ (USCO Part 2)",
    sections: [
      {
        headingTh: "1. Dual-Layer Provenance: C2PA v2.5 + DeepMind SynthID",
        bodyTh:
          "เมื่อ 19 พ.ค. 2026 OpenAI และ Google ปรับมาตรฐานร่วมกันให้ใช้การยืนยันที่มา 2 ชั้นควบคู่กัน เพราะแต่ละชั้นอุดช่องโหว่ของอีกชั้นได้พอดี:",
        bulletsTh: [
          "C2PA v2.5 (Cryptographic Manifest): ฝังประวัติการสร้างและแก้ไขด้วยลายเซ็นดิจิทัล X.509 PKI ในกล่อง JUMBF แต่ข้อจำกัดคือ Hard-bound Hash จะพังทันทีเมื่อภาพถูกครอปหรือบีบอัดใหม่",
          "DeepMind SynthID (Imperceptible Watermark): ลายน้ำระดับพิกเซล/เสียงที่ทนต่อการครอป ย่อขนาด หรือบีบอัด แต่ไม่มี Manifest แสดงประวัติการแก้",
          "กับดัก CDN & Image Optimizer: ไลบรารี sharp ค่าเริ่มต้น, Fastly Image Optimizer หรือการแปลงเป็น AVIF/ICO มักลบกล่อง JUMBF ของ C2PA ทิ้งโดยไม่แจ้งเตือน! ต้องเปิด Metadata,preserve=c2pa และตั้ง Cache TTL ≤ 30 วัน",
        ],
      },
      {
        headingTh: "2. ลิขสิทธิ์ USCO Part 2 และป้ายแจ้งเตือน EU AI Act Art. 50",
        bodyTh:
          "รายงาน US Copyright Office Part 2 (29 ม.ค. 2025) ยืนยันว่า 'Text Prompt ล้วนๆ ไม่ก่อให้เกิดลิขสิทธิ์' และไม่มี 'กฎแก้ 30%' ตามกฎหมาย ความคุ้มครองเกิดเฉพาะส่วนที่มนุษย์สร้างสรรค์/จัดวางเพิ่มเติมอย่างประจักษ์ ส่วน EU AI Act Art. 50 บังคับให้แสดงป้ายเปิดเผยสื่อ AI ที่เข้าถึงได้ตั้งแต่ First Interaction (ห้ามซ่อนใน Footer หรือ ToS)",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่าง Accessible EU AI Act Art. 50 First-Interaction Disclosure Badge ใน React",
      lang: "tsx",
      code: `export function AiMediaBadge({ hasC2pa }: { hasC2pa: boolean }) {
  return (
    <div
      role="note"
      aria-label="สื่อนี้สร้างด้วยปัญญาประดิษฐ์และมีการฝังข้อมูลรับรองที่มา"
      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink"
    >
      <span>สร้างด้วย AI</span>
      {hasC2pa && <span className="font-mono text-teal">· C2PA Verified</span>}
    </div>
  );
}`,
    },
    doListTh: [
      "ใช้ Dual-Layer Provenance (C2PA v2.5 + SynthID) และตั้งค่า Edge CDN ให้รักษา C2PA Metadata (TTL ≤ 30 วัน)",
      "แสดงป้ายเปิดเผยสื่อ AI อย่างชัดเจนตั้งแต่การโต้ตอบครั้งแรก (First Interaction)",
    ],
    dontListTh: [
      "อย่าส่งภาพที่มี C2PA ผ่าน sharp() ค่าเริ่มต้นโดยไม่ตรวจสอบว่า JUMBF Manifest ยังอยู่ครบ",
      "อย่าซ่อนข้อความแจ้งเตือน AI ไว้ใน Terms of Service หรือตัวอักษรจางๆ ท้ายหน้าเว็บ",
    ],
    keyTakeawayTh:
      "สื่อ AI บนเว็บต้องรักษา Provenance 2 ชั้น (C2PA + SynthID) ไม่ให้โดน Image Optimizer ลบทิ้ง และติดป้ายแจ้งเตือนตั้งแต่แรกเห็นตาม EU AI Act Art. 50",
  },
};
