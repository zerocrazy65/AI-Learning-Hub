import type { ModuleContent } from "../types";

export const module05: ModuleContent = {
  slug: "05-ai-content-creation",
  code: "M05",
  canonicalNumber: 5,
  sequencePosition: 6,
  phase: 2,
  phaseLabelTh: "เฟส 2 · แทร็กประยุกต์เฉพาะทาง (แทร็ก C — Design-to-Code & Media)",
  accent: "amber",
  heroImage: "/images/phase-2-applied.jpg",
  titleTh: "วิศวกรรม Design-to-Code, Media APIs และ Provenance (C2PA)",
  titleEn: "AI Content Creation",
  subtitleTh:
    "เชื่อม Figma Remote MCP สู่โค้ด React ด้วย DESIGN.md & Code Connect v2, คุมคุณภาพ UI กันงาน 'AI Slop' ด้วย Visual QA และจัดการลิขสิทธิ์/ลายน้ำ C2PA + SynthID ตามกฎหมายปลายปี 2026",
  hours: 14,
  estimatedReadMin: 10,
  readingGuide: {
    whoShouldReadTh: "ห้ามพลาดสำหรับ Frontend & Design Engineer — สอนวิธีเชื่อม Design System จริงเข้ากับ AI และผลิต Component/ป้าย C2PA ที่จะนำไปใช้ต่อใน Capstone M7",
    focusPointsTh: [
      "Figma Remote MCP (36 Tools) vs Desktop MCP (12 Tools), Code Connect v2 และวิธีป้องกัน Token Bloat (~18.9K)",
      "Visual QA แยก Generator/Evaluator ด้วยเกณฑ์ 4 ข้อของ Anthropic เพื่อกำจัดงาน UI แบบ AI Slop",
      "Dual-Layer Provenance (C2PA v2.5 + SynthID), การกัน CDN ลบ Metadata และกฎหมาย USCO Part 2 / EU AI Act Art. 50",
    ],
    skippableTh: "ถ้าโปรเจกต์ของคุณไม่ได้สร้างวิดีโอหรือเสียง สามารถอ่านบท 5.4 (Veo/Omni/TTS) แบบภาพรวมแล้วโฟกัสที่บท 5.1, 5.2 และ 5.5 ได้เลย",
  },
  tocGuide: [
    { id: "scope", titleTh: "ขอบเขตและเป้าหมาย", guideTh: "แยกงานแบรนด์/UI ออกจากงานเขียน (M4) และกราฟข้อมูล (M6)" },
    { id: "lessons", titleTh: "โครงสร้าง 5 บทเรียนย่อย", guideTh: "Figma MCP → Visual QA → Image/SVG → Video/TTS → C2PA/Law" },
    { id: "architecture", titleTh: "สายพาน 4 ชั้น & 5 กับดักสำคัญ", guideTh: "ระวังต้นทุน gpt-image-2.6 ที่พุ่ง 3.3–4.2× และ Sharp ลบ C2PA" },
    { id: "comparison", titleTh: "เปรียบเทียบเครื่องมือ Design & Media", guideTh: "Figma Remote vs Desktop, OpenAI vs Gemini, Recraft vs FLUX" },
    { id: "security", titleTh: "กฎหมายลิขสิทธิ์ USCO & EU AI Act Art. 50", guideTh: "หักล้างความเชื่อผิดๆ เรื่อง 'แก้ 30% แล้วได้ลิขสิทธิ์'" },
    { id: "project", titleTh: "แบบฝึกหัด & Milestone 4C", guideTh: "สร้าง On-Brand Media Studio พร้อมป้ายเปิดเผยข้อมูล AI" },
    { id: "gaps", titleTh: "ช่องว่างที่ต้องตรวจเพิ่ม & แหล่งอ้างอิง", guideTh: "ตารางราคาสื่อ Google ที่ขาดหาย และไลบรารี C2PA บน Node.js" },
  ],
  prerequisitesTh: [
    "จบ Module 01 (SDKs, Zod) และ Module 02 (AGENTS.md, Playwright MCP)",
    "เชี่ยวชาญ CSS / Tailwind, React Components และใช้งาน Figma พื้นฐานได้",
    "บัญชี Figma ที่เปิด Dev Mode / MCP และ API Key สำหรับ Multimodal Media",
  ],
  stackTags: ["Figma Remote MCP", "Code Connect v2", "DESIGN.md", "gpt-image-2.6", "gemini-3-pro-image", "Recraft SVG", "C2PA v2.5 + SynthID"],
  inScopeTh: [
    "Figma Remote vs. Desktop MCP, Code Connect v2 (*.figma.ts), DESIGN.md และ Tailwind v4 CSS Variables",
    "Automated Visual QA ด้วย Playwright + แยก Evaluator Agent บนเกณฑ์ 4 ข้อของ Anthropic",
    "Programmatic Image/Vector/Video/Audio APIs (OpenAI 2.6 SSE, Nano Banana Pro, Recraft XML SVG, Veo 3.1, Omni 1.2, Gemini TTS)",
    "Dual-Layer Provenance (C2PA v2.5 + SynthID), กฎ Edge CDN (TTL ≤ 30 วัน), USCO Part 2 และ EU AI Act Art. 50",
  ],
  deferredTh: [
    "งานเขียนเอกสาร Markdown & Vale → Module 04 · กราฟวิเคราะห์ข้อมูล BI → Module 06",
    "การนำ DESIGN.md และป้าย C2PA ไปประกอบในแอป Full-Stack → Module 07",
    "CI/CD Compliance Audits เต็มรูปแบบ → Module 08",
  ],
  lessons: [
    {
      id: "m05-l1",
      code: "5.1",
      titleTh: "Figma MCP Server, Code Connect v2 และ DESIGN.md",
      hours: 3.0,
      summaryTh: "ให้ AI อ่าน Design AST และ Design Tokens จริงแทนการเดาจากรูปภาพหน้าจอ",
      keyConcepts: ["Remote MCP (36 Tools, Streamable HTTP) vs. Desktop (12 Tools)", "โควตาตาม Seat (Starter 20/ด. · Dev/Full 200–600/วัน)", "get_variable_defs → Tailwind v4 Variables", "Code Connect v2 (*.figma.ts) & DESIGN.md"],
    },
    {
      id: "m05-l2",
      code: "5.2",
      titleTh: "Bidirectional Design Engineering & Visual QA กันงาน AI Slop",
      hours: 2.5,
      summaryTh: "จับภาพหน้าจอจริงด้วย Playwright ให้ Evaluator แยกอิสระให้คะแนนและสั่งแก้จุดที่ดูโหล",
      keyConcepts: ["Generator/Evaluator Separation แก้ Leniency Bias", "เกณฑ์ 4 ข้อ: Design Quality, Originality, Craft, Functionality", "ให้น้ำหนัก Design Quality & Originality สูงกว่า", "Optional: use_figma (จำกัด 20 KB บน create_branch)"],
    },
    {
      id: "m05-l3",
      code: "5.3",
      titleTh: "Programmatic Image & Vector Generation APIs",
      hours: 3.0,
      summaryTh: "สตรีมภาพแบบ Progressive ผ่าน SSE, แก้ภาพเฉพาะจุดด้วย Markup Overlay และสร้าง XML SVG แท้",
      keyConcepts: ["gpt-image-2.6-sunburst/flare + partial_images (0–3 SSE)", "PNG Markup Overlay (/v1/images/edits)", "gemini-3-pro-image (4K, 14 Refs) vs. nano-banana-2.1", "Recraft v3/v4 DOM-Editable XML <svg>"],
    },
    {
      id: "m05-l4",
      code: "5.4",
      titleTh: "Video, Audio และ Template Automation Pipelines",
      hours: 2.5,
      summaryTh: "คุมงบสร้างวิดีโอด้วยสูตร Draft 360p ก่อนเรนเดอร์จริงครั้งเดียว และสร้างเสียงผ่าน TTS API",
      keyConcepts: ["Draft-Low, Render-Once (360p $0.0232/s → 4K $0.2085/s [9×])", "Veo 3.1 (~95.7s P50) vs. Gemini Omni 1.2 Flash", "gemini-3.8-flash-tts (/v1/audio/speech)", "Optional: ElevenLabs Flows & Templates API"],
    },
    {
      id: "m05-l5",
      code: "5.5",
      titleTh: "Media Provenance (C2PA + SynthID), ลิขสิทธิ์ & ป้ายแจ้งเตือน AI",
      hours: 3.0,
      summaryTh: "รักษาหลักฐานที่มาของสื่อไม่ให้ CDN ลบทิ้ง และออกแบบ UI ให้ถูกต้องตามกฎหมายลิขสิทธิ์และ EU AI Act",
      keyConcepts: ["C2PA v2.5 (X.509 PKI, JUMBF) + DeepMind SynthID", "Edge CDN Metadata,preserve=c2pa (Cache TTL ≤ 30 วัน)", "USCO Part 2: Prompt อย่างเดียวไม่มีลิขสิทธิ์", "EU AI Act Art. 50 ป้ายแจ้งเตือนตั้งแต่ครั้งแรกที่เห็น"],
    },
  ],
  architectureTitleTh: "สายพาน 4 ชั้น: จาก Design Intent สู่สื่อที่ตรวจสอบย้อนหลังได้",
  architectureFlow: `[Tier 1: Design Intent]  Figma MCP (Variables, Code Connect v2, DESIGN.md)
            │
            ▼
[Tier 2: Generation]     Server Route Handlers (OpenAI 2.6 SSE, Nano Banana Pro, Recraft SVG)
            │
            ▼
[Tier 3: Visual QA]      Playwright Viewport Capture ──► Isolated Evaluator LLM (4-Criterion Rubric)
            │
            ▼
[Tier 4: Provenance]     C2PA JUMBF + SynthID ──► Edge CDN (Metadata,preserve=c2pa, TTL ≤ 30d)
                         ──► Accessible EU AI Act Art. 50 First-Interaction UI Badge`,
  traps: [
    {
      titleTh: "กับดัก 1 · โยนทั้งหน้า Figma เข้า MCP ทำให้ Token บวม (~18.9K แค่โหลด Tool)",
      detailTh: "ส่งเฉพาะ Node URL ของ Component ที่ต้องการ และจัด Auto Layout ให้สะอาดก่อน เพราะ MCP ส่งความรกของ Canvas เข้าไปให้ AI ตรงๆ",
    },
    {
      titleTh: "กับดัก 2 · ต้นทุนแฝงของ gpt-image-2.6 พุ่ง 3.3×–4.2× สำหรับภาพ Draft",
      detailTh: "แม้ราคาต่อ 1M Output Token จะเท่าเดิม (\$30) แต่ v2.6 ใช้ ~823 Token ต่อภาพ 1024×1024 เทียบกับ 196 Token ใน v2.5",
    },
    {
      titleTh: "กับดัก 3 · วิดีโอที่สร้างไม่สวยไม่คืนเงิน",
      detailTh: "ทั้ง Veo 3.1 และ Omni 1.2 คืนเงินเฉพาะเคสที่ติด Safety Block เท่านั้น หากผิดสไตล์แบรนด์ยังถูกคิดเงินเต็ม — ต้อง Draft ที่ 360p เสมอ",
    },
    {
      titleTh: "กับดัก 4 · Sharp และ CDN ค่าเริ่มต้นลบ C2PA Manifest ทิ้งเงียบๆ",
      detailTh: "การย่อรูปด้วย sharp ใน Node.js หรือ Fastly ค่าเริ่มต้นจะตัดกล่อง JUMBF ทิ้ง ต้องใช้กฎ preserve=c2pa พร้อมเซ็นใหม่ที่ Edge (TTL ≤ 30 วัน) และพึ่ง SynthID เป็นชั้นสำรอง",
    },
    {
      titleTh: "กับดัก 5 · use_figma หายจากรายการ Tool แบบสุ่ม",
      detailTh: "มีรายงานว่า use_figma หายไปชั่วคราวในบางเซสชัน ควรเช็ก tools/list ตอน Runtime แล้วสลับกลับเป็นโหมด Read-Only อัตโนมัติ",
    },
  ],
  comparison: {
    titleTh: "เปรียบเทียบเครื่องมือ Design-to-Code และ Provenance",
    headers: ["คู่เทียบ", "ตัวเลือก A", "ตัวเลือก B"],
    rows: [
      ["Figma MCP", "Remote MCP (36 Tools, OAuth ทีม, อ่าน/เขียนผ่าน URL)", "Desktop MCP (12 Tools, อิง Selection บนเครื่อง, สำหรับ Gov)"],
      ["Image Flagship", "OpenAI gpt-image-2.6 (SSE partial_images + Markup Edit)", "Gemini 3 Pro Image (4K, 14 Refs, Typography หลายภาษา)"],
      ["Vector vs. Open-Weight", "Recraft v3/v4 (XML <svg> แก้ CSS ได้, ~$0.08/ภาพ)", "FLUX.1 Schnell (Open-Weight/Self-host, ~$0.003/ภาพ)"],
      ["Provenance Stack", "C2PA v2.5 (ประวัติแก้ไขแบบ PKI แต่ขาดเมื่อถูกครอป)", "DeepMind SynthID (ลายน้ำในพิกเซล ทนครอป/ย่อ ไม่มี Manifest)"],
    ],
  },
  securityAndCaveatsTh: [
    "Server-Side Isolation: ห้ามเรียก Media API จากฝั่ง React Browser เด็ดขาด ให้ผ่าน Server Route Handler เพื่อซ่อน Key และตรวจ Moderation",
    "USCO Part 2 Report (29 ม.ค. 2025): การพิมพ์ Prompt อย่างเดียวไม่ก่อให้เกิดลิขสิทธิ์ในสหรัฐฯ และไม่มีกฎหมาย 'กฎแก้ 30%' ต้องมีงานสร้างสรรค์และการจัดวางโดยมนุษย์ที่จับต้องได้",
    "EU AI Act Article 50: หน้าที่ติดป้ายแจ้งเตือนของ Deployer มีผลทันทีตั้งแต่วันที่ 2 ส.ค. 2026 (ช่วงผ่อนผันของ Provider หมดเขต 2 ธ.ค. 2026; ปรับสูงสุด €15M / 3%) ห้ามซ่อนไว้ใน Footer หรือ ToS",
    "Endpoint ที่ปิดแล้ว: dall-e-2/3 (12 พ.ค. 2026), gpt-image-1 (23 ต.ค. 2026), gpt-image-1.5 & 1-mini (1 ธ.ค. 2026); gpt-image-2 ปิด 10 ก.พ. 2027",
  ],
  drillsTh: [
    "ดึง Design Variables จาก Figma Remote MCP แปลงเป็น Tailwind v4 CSS Tokens + DESIGN.md",
    "สตรีม gpt-image-2.6 partial_images ผ่าน SSE ใน Next.js Route Handler",
    "รัน Playwright Visual QA 2 รอบ โดยให้ Evaluator แยกอิสระตรวจตามเกณฑ์ 4 ข้อ",
    "ทดสอบว่า C2PA Manifest ยังอยู่ครบหลังผ่าน Pipeline ย่อรูป",
  ],
  milestone: {
    id: "milestone-4c",
    code: "Milestone 4C",
    titleTh: "On-Brand Multimodal Design Studio",
    deliverableTh:
      "แดชบอร์ดสร้างสื่อ Next.js ที่อ่านกฎจาก DESIGN.md, สตรีมภาพแบบ Progressive (partial_images) และ Recraft SVG, ตรวจคุณภาพด้วย Vision QA, ตรวจสอบ C2PA Manifest และแสดงป้าย EU AI Act Art. 50 (ส่งต่อใช้ใน M7)",
    passRubricTh: "ไม่มี Design Token แบบ Hardcode, ตรวจ C2PA Manifest ได้ และบันทึกหมายเหตุลิขสิทธิ์ตาม USCO Part 2",
    distinctionRubricTh: "มี Playwright Visual QA อัตโนมัติ, รักษา C2PA ผ่าน Edge Transform (TTL ≤ 30 วัน) และแสดงป้าย Art. 50 ที่เข้าถึงได้ตั้งแต่แรกเห็น",
  },
  openGapsTh: [
    "ตารางราคา Google AI Studio ขาดหายหลังหัวข้อ gemini-3-pro-image, ราคา Veo 3.1 ถูกลบเมื่อ 23 พ.ย. 2026 และราคา gemini-omni-1.2-flash ขัดแย้งกัน (\$7.50–\$18.00/1M)",
    "เอกสารต้นทางยังไม่ได้ระบุชื่อไลบรารี JS/TS สำหรับจัดการ C2PA (เช่น c2pa-node / c2patool) และอ้างอิงแหล่งรองเรื่อง Cloud CDN/SynthID",
    "ขาดลิมิตขนาดไฟล์อัปโหลด/Moderation Schema ของ OpenAI /v1/images/edits และ HMAC Webhook Header ของ ElevenLabs",
  ],
  references: [
    { label: "Figma — Remote MCP Setup & Tools", url: "https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/", groupTh: "Figma MCP" },
    { label: "Anthropic — Harness Design for Long-Running Apps", url: "https://www.anthropic.com/research/harness-design-long-running-apps", groupTh: "Visual QA" },
    { label: "OpenAI — Image Generation Guide", url: "https://developers.openai.com/api/docs/guides/image-generation", groupTh: "Media APIs" },
    { label: "Google DeepMind — Nano Banana Pro & Veo", url: "https://deepmind.google/models/gemini-image/pro/", groupTh: "Media APIs" },
    { label: "Recraft — API Endpoints Reference", url: "https://www.recraft.ai/docs/api-reference/endpoints", groupTh: "Vector" },
    { label: "C2PA — Technical Specification v2.5", url: "https://spec.c2pa.org/specifications/specifications/2.5/specs/C2PA_Specification.html", groupTh: "Provenance" },
    { label: "USCO — Part 2 Copyrightability Report (PDF)", url: "https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf", groupTh: "Legal" },
  ],
};
