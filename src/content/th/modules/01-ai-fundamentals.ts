import type { ModuleContent } from "../types";

export const module01: ModuleContent = {
  slug: "01-ai-fundamentals",
  code: "M01",
  canonicalNumber: 1,
  sequencePosition: 1,
  phase: 1,
  phaseLabelTh: "เฟส 1 · ปูรากฐานวิศวกรรม AI",
  accent: "teal",
  heroImage: "/images/phase-1-foundations.jpg",
  titleTh: "พื้นฐาน AI และวิศวกรรมบริบท (Context Engineering)",
  titleEn: "AI Fundamentals & Context Engineering",
  subtitleTh:
    "เปลี่ยนจากการพิมพ์แชตแบบลองผิดลองถูก สู่การคุม Token Economics, Attention Budget, Prompt Caching ลดต้นทุน 95% และ Structured Outputs ด้วย Zod",
  hours: 16,
  estimatedReadMin: 10,
  readingGuide: {
    whoShouldReadTh: "บังคับอ่านเป็นบทแรกสำหรับทุกคน แม้จะเคยเรียก OpenAI/Gemini API มาก่อน เพราะปูรากฐานเรื่องราคา Token, Context Rot และ Caching ที่ทุกโมดูลถัดไปต้องใช้",
    focusPointsTh: [
      "แยกให้ออกระหว่าง Prefill vs. Decode และทำไม Output/Thinking Token ถึงแพงกว่า Input 5 เท่า",
      "วิธีวางลำดับ Static-First Prefix เพื่อให้ได้ส่วนลด Prompt Caching 90%–97.5%",
      "การบังคับ JSON Schema / Zod และดักจับ Safety Refusal ก่อนเรียก JSON.parse",
    ],
    skippableTh: "ถ้าคุ้นเคยกับ TypeScript REST API และ Zod อยู่แล้ว สามารถอ่านบท 1.1–1.2 แบบเร็ว แล้วไปลงลึกที่บท 1.3 (Reasoning) และ 1.5 (Prompt Caching) ได้เลย",
  },
  tocGuide: [
    { id: "scope", titleTh: "ขอบเขตและเป้าหมาย", guideTh: "ดูว่าบทนี้สอนอะไรและตัดอะไรไปไว้บทอื่น" },
    { id: "lessons", titleTh: "โครงสร้าง 6 บทเรียนย่อย", guideTh: "เช็กหัวข้อหลักและติ๊กเก็บความคืบหน้ารายบท" },
    { id: "simulator", titleTh: "ทดลองคำนวณต้นทุน Token & Cache", guideTh: "ลองลากสไลเดอร์ดูผลต่างค่าใช้จ่ายแบบสดๆ" },
    { id: "architecture", titleTh: "สถาปัตยกรรม Prefix & 5 กับดักสำคัญ", guideTh: "จุดที่นักพัฒนาพลาดบ่อยสุดในงาน Production" },
    { id: "comparison", titleTh: "เปรียบเทียบ 4 ค่ายหลัก", guideTh: "เทียบ API, Reasoning, Caching และ ZDR" },
    { id: "security", titleTh: "ความปลอดภัย ราคา และวันที่สำคัญ", guideTh: "ตารางราคาปลายปี 2026 และนโยบาย Privacy" },
    { id: "project", titleTh: "แบบฝึกหัด & Milestone 1", guideTh: "สเปกโปรเจกต์ prompt-bench CLI + เกณฑ์ผ่าน" },
    { id: "gaps", titleTh: "ช่องว่างที่ต้องตรวจเพิ่ม & แหล่งอ้างอิง", guideTh: "จุดที่เอกสารทางการยังไม่ระบุตัวเลขชัดเจน" },
  ],
  prerequisitesTh: [
    "เขียน TypeScript/JavaScript, HTTP/REST, JSON และ Git พื้นฐานได้",
    "Node.js 22+ และ API Key อย่างน้อย 2 ค่าย (Google AI Studio, OpenAI หรือ Anthropic)",
    "ทางเลือก: ติดตั้ง Ollama บนเครื่องสำหรับรันโมเดล Open-Weight",
  ],
  stackTags: ["@google/genai", "openai v7.x", "@anthropic-ai/sdk", "Vercel AI SDK v7", "Zod"],
  inScopeTh: [
    "กลไก Tokenization, Prefill vs. Decode, KV Cache และอาการ Context Rot บนหน้าต่าง 1M+",
    "การเรียกใช้งาน SDK สมัยใหม่ (Interactions API, Responses API, Messages API + แนะนำ Vercel AI SDK v7)",
    "การปรับระดับการคิดของ Reasoning Models และการส่งต่อ Encrypted Thought Signatures แบบ Stateless",
    "Structured Outputs ด้วย Zod/JSON Schema, Prefix Caching, Model Pinning และ Data Privacy (ZDR)",
  ],
  deferredTh: [
    "Agent Loops หลายขั้นตอน และ AGENTS.md / SKILL.md → เรียนใน Module 02",
    "PostgreSQL Hybrid RAG และ MCP Knowledge Connectors → เรียนใน Module 03",
    "Generative UI Streaming และ ToolLoopAgent เต็มรูปแบบ → เรียนใน Module 07",
    "ระบบ Eval CI (Promptfoo) และ OWASP Red Teaming → เรียนใน Module 08",
  ],
  lessons: [
    {
      id: "m01-l1",
      code: "1.1",
      titleTh: "เบื้องหลัง LLM: Prefill, Decode, Tokens และ Context Rot",
      hours: 2.0,
      summaryTh: "เข้าใจว่าทำไม Output Token แพงกว่า Input 5–8.33 เท่า และทำไม Context 1M Token ถึงยังจำข้อมูลหล่นได้",
      keyConcepts: ["Subword Tokenization (~4 ตัวอักษร/Token)", "Prefill (Compute-bound) vs. Decode (Memory-bound)", "n² Self-Attention & Context Rot", "ข้อจำกัด temperature & seed"],
    },
    {
      id: "m01-l2",
      code: "1.2",
      titleTh: "Modern API Primitives ข้ามผู้ให้บริการ",
      hours: 2.5,
      summaryTh: "เจาะลึก Thin Provider SDKs (ครองส่วนแบ่ง npm 75.2%) เทียบกับ Vercel AI SDK v7 (20.4%) และ Local Ollama/vLLM",
      keyConcepts: ["Gemini Interactions API", "OpenAI Responses API (+3% SWE-bench)", "Anthropic Messages API", "Local OpenAI-Compatible Endpoint"],
    },
    {
      id: "m01-l3",
      code: "1.3",
      titleTh: "การคุม Reasoning Models และ Thought Signatures",
      hours: 2.5,
      summaryTh: "เลิกใช้ Prompt 'think step by step' แล้วคุมความลึกการคิดผ่านพารามิเตอร์ พร้อมเก็บลายเซ็นความคิดแบบ Stateless",
      keyConcepts: ["thinking_level / reasoning.effort / adaptive thinking", "reasoning_extraction refusal (Opus 5.5)", "Thinking Token คิดราคาเท่า Output", "Encrypted Thought Signatures (store: false)"],
    },
    {
      id: "m01-l4",
      code: "1.4",
      titleTh: "Type-Safe Structured Outputs ด้วย Zod & JSON Schema",
      hours: 3.0,
      summaryTh: "บังคับไวยากรณ์ JSON ระดับ Decoding ให้ตรง TypeScript 100% แยกจากการเรียก Function Calling",
      keyConcepts: ["Constrained Decoding (strict: true)", "Discriminated Unions (anyOf)", "ดักจับ Safety Refusal ก่อน JSON.parse", "แยก Formatting ออกจาก Tool Calling"],
    },
    {
      id: "m01-l5",
      code: "1.5",
      titleTh: "สถาปัตยกรรม Prefix และการจูน Prompt Caching",
      hours: 3.0,
      summaryTh: "จัดเรียง Payload แบบ Static-First เพื่อลดค่า Input Token ลง 90%–97.5% และจัดการ Context Compaction",
      keyConcepts: ["Gemini 4 Implicit Cache (≥4,096 tokens, ลด 95%)", "Claude cache_control (5m 1.25× / 1h 2.0×)", "2,050-token trailing recompute", "OpenAI >272K Surcharge (2× / 1.5×)"],
    },
    {
      id: "m01-l6",
      code: "1.6",
      titleTh: "Prompts-as-Code, Model Pinning และ Data Governance",
      hours: 3.0,
      summaryTh: "จัดการ Prompt เป็นโมดูล `.ts` บน Git, ล็อก Snapshot โมเดล, ป้องกัน Injection พื้นฐาน และแยก Free vs. Paid Privacy",
      keyConcepts: ["Typed prompts/*.ts", "Immutable Snapshot Pinning", "Instruction Hierarchy", "Free vs. Paid Training & ZDR (store: false)"],
    },
  ],
  widget: "token-cache",
  architectureTitleTh: "ลำดับการจัดวาง Prefix เพื่อรักษา Prompt Cache (Static-First)",
  architectureFlow: `[1. Model Config & Static Tool Definitions]     <-- คงที่ (Cached 90–97.5%)
[2. Developer System Instructions]              <-- คงที่ (Cached)
[3. Shared Reference Context / Few-Shot]        <-- คงที่ (Cached)
─────────────── Cache Breakpoint ───────────────
[4. Volatile Turn History / Timestamps / User]  <-- เปลี่ยนทุกรอบ (Uncached)`,
  traps: [
    {
      titleTh: "กับดัก 1 · หน้าต่าง 1M Token ไม่ได้แปลว่าจำได้แม่นทุกจุด",
      detailTh: "กลไก Self-Attention ขยายตัวแบบ n² ทำให้ความแม่นยำในการดึงข้อมูลและเหตุผลหลายขั้นตอนตกลงเมื่อบริบทยาวขึ้น (Context Rot) ต้องจัดการและบีบอัดบริบทเสมอ",
    },
    {
      titleTh: "กับดัก 2 · ตั้ง max_output_tokens ต่ำไม่ได้ช่วยประหยัดค่าคิด",
      detailTh: "max_output_tokens เป็นเพียงตัวตัดวงจรปลายทาง โมเดลอาจใช้โควตาคิดภายในจนหมดแล้วคืนค่าข้อความว่าง (incomplete) โดยยังคิดเงินค่า Thinking Token เต็มอัตรา Output",
    },
    {
      titleTh: "กับดัก 3 · ใส่ Timestamp หรือ Request ID ไว้ต้น System Prompt",
      detailTh: "Prompt Caching เทียบไบต์จากบนลงล่าง การวางค่าที่เปลี่ยนทุกรอบไว้ด้านบนจะทำลาย Cache Hit ของเนื้อหาด้านล่างทั้งหมด 100%",
    },
    {
      titleTh: "กับดัก 4 · Safety Refusal ทะลุ JSON Schema ออกมาได้",
      detailTh: "ตัวกรองความปลอดภัยทำงานนอก Constrained Decoding จึงคืนค่า refusal payload แทน JSON ที่ตรง Schema ต้องตรวจ response.refusal / stop_reason ก่อน JSON.parse เสมอ",
    },
    {
      titleTh: "กับดัก 5 · ปิด Thinking บน Claude Opus 5.5 จะได้ HTTP 400",
      detailTh: "Opus 5.5 บังคับใช้ Adaptive Thinking ตลอดเวลา ส่วนบน OpenAI Chat Completions รุ่น gpt-6-luna ต้องตั้ง reasoning_effort: 'none' หากจะเรียก Tool",
    },
  ],
  comparison: {
    titleTh: "เปรียบเทียบสถาปัตยกรรม 4 ค่ายหลัก (ปลายปี 2026)",
    headers: ["ผู้ให้บริการ", "API & SDK หลัก", "การคุม Reasoning", "กลไก Prompt Caching", "State / ZDR"],
    rows: [
      ["Google Gemini 4", "Interactions API (@google/genai)", "thinking_level (low–xhigh)", "Implicit เท่านั้น (≥4,096 tokens ลด 95%, ฟรีค่าเขียน)", "store: false ปิด chaining & background"],
      ["OpenAI GPT-6.x", "Responses API (openai v7.x)", "reasoning.effort (none–max)", "Automatic prefix cache; >272K คิดเพิ่ม 2×/1.5×", "รองรับ store: false (ZDR) + Compaction"],
      ["Anthropic Claude 5.x", "Messages API (@anthropic-ai/sdk)", "adaptive thinking (บังคับบน Opus 5.5)", "cache_control (5m 1.25× / 1h 2.0×, ลดอ่าน 90–97.5%)", "Client คุม history เอง; แทรก mid-turn ได้"],
      ["Local (Ollama/vLLM)", "OpenAI-Compatible HTTP", "ตามรุ่น (Gemma 4, Qwen3.8, DeepSeek V4)", "PagedAttention KV prefix reuse (vLLM)", "ข้อมูลอยู่ในเครื่อง 100% แต่ต้องมี GPU"],
    ],
  },
  securityAndCaveatsTh: [
    "เลิกใช้ @google/generative-ai (Deprecated 30 พ.ย. 2025) ให้ใช้ @google/genai แทน",
    "ราคาโปรโมชัน gemini-4-carbon (\$2/\$10) หมดอายุ 30 พ.ย. 2026 และปรับเป็น \$4.00 Input / \$20.00 Output ต่อ 1M Tokens ตั้งแต่ 1 ธ.ค. 2026",
    "ตารางราคาอ้างอิงปลายปี 2026 (Input/Output ต่อ 1M Tokens): สายประหยัด gpt-6-luna (\$0.10/\$0.50), claude-haiku-5.5 (\$0.10/\$0.50), gemini-3.5-flash-lite (\$0.30/\$2.50) · สายหลัก gpt-6.1-terra (\$1/\$5), gpt-6-sol (\$2/\$10), gemini-4-carbon (\$4/\$20) · ตัวท็อป gpt-6-astra (\$8/\$40)",
    "OWASP LLM01/LLM02: แยก Untrusted User Input ไว้ใน Role User/Tool เสมอ และใช้ Commercial Paid Tier + store: false เมื่อต้องรับประกันไม่นำข้อมูลไปเทรนโมเดล",
  ],
  drillsTh: [
    "วัดความหน่วงและต้นทุนเมื่อปรับ thinking_level / reasoning.effort ข้าม 2 ค่าย",
    "สร้าง Zod Discriminated Union (ActionableBug vs. NeedsClarification) พร้อมดัก Safety Refusal",
    "ทดลองย้าย Timestamp จาก System Prompt ไปท้าย User Turn เพื่อกู้ Cache Hit >85%",
    "รันการสนทนาหลายรอบแบบ store: false โดยส่ง Encrypted Thought Signatures กลับครบถ้วน",
  ],
  milestone: {
    id: "milestone-1",
    code: "Milestone 1",
    titleTh: "prompt-bench — เครื่องมือ CLI วัดประสิทธิภาพและต้นทุนข้ามค่าย",
    deliverableTh:
      "TypeScript CLI รันชุดทดสอบ 15 เคสกับ Frontier API ≥2 ค่าย + Ollama 1 ตัว บังคับตรวจ Zod 100% คำนวณค่าใช้จ่ายจริงก่อน/หลัง Caching และสร้างรายงาน Markdown อัตโนมัติ",
    passRubricTh: "Output ผ่าน Zod 100% (ไร้ Regex), Pin รุ่นโมเดลชัดเจน และได้ Cache Hit >80%",
    distinctionRubricTh: "รองรับ Discriminated Union, ดัก Refusal ครบ, รักษา Thought Signatures แบบ Stateless และบันทึกต้นทุนรายเทิร์น",
  },
  openGapsTh: [
    "ขั้นต่ำจำนวน Token ของ Prompt Caching สำหรับ Claude 5.5 / 5.2 (ตารางต้นฉบับไม่เรนเดอร์) — ต้องเช็กหน้า Pricing สดของ Anthropic",
    "เพดานความลึก/จำนวน Property สูงสุดของ Strict JSON Schema และ Export Path ของ zodTextFormat",
    "สถานะการแก้บั๊ก TypeScript Union Narrowing ใน @google/genai v2.x/v3.x",
    "อัตราราคา >272K Tokens ของ GPT-6.2 Astra/Sol และสถานะ Batch API บน Gemini Interactions API",
  ],
  references: [
    { label: "Google AI Studio — Latest Models & Caching", url: "https://aistudio.google.com/docs/caching", groupTh: "Google" },
    { label: "Google AI Studio — Gemini Thinking", url: "https://aistudio.google.com/docs/thinking", groupTh: "Google" },
    { label: "Google AI Studio — Structured Output", url: "https://aistudio.google.com/docs/structured-output", groupTh: "Google" },
    { label: "OpenAI — Migrate to Responses API", url: "https://developers.openai.com/api/docs/guides/migrate-to-responses", groupTh: "OpenAI" },
    { label: "OpenAI — Reasoning Best Practices", url: "https://developers.openai.com/api/docs/guides/reasoning-best-practices", groupTh: "OpenAI" },
    { label: "Anthropic — Prompt Caching", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching", groupTh: "Anthropic" },
    { label: "Anthropic — Effective Context Engineering", url: "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents", groupTh: "Anthropic" },
    { label: "Zentor — AI SDK Landscape 2026", url: "https://zentor.ai/blog/ai-sdk-wars-npm-2026", groupTh: "Ecosystem" },
  ],
};
