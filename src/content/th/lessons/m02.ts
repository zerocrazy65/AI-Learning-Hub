import type { LessonDeepDive } from "../types";

export const M02_LESSONS: Record<string, LessonDeepDive> = {
  "m02-l1": {
    whyItMattersTh:
      "ความผิดพลาดอันดับหนึ่งของนักพัฒนาที่เริ่มสร้าง Agent คือการปล่อย AI วนลูปอิสระ (Autonomous Loop) กับทุกปัญหา ทั้งที่งาน 80% แก้ได้เร็วกว่า ถูกกว่า และเสถียรกว่าด้วย Composable Workflows ที่กำหนดเส้นทางได้แน่นอน",
    sections: [
      {
        headingTh: "1. สเปกตรัม 7 ระดับของ Workflow vs. Agent",
        bodyTh:
          "แนวทางจาก Anthropic แนะนำให้เริ่มจากระดับที่เรียบง่ายที่สุดเสมอ แล้วค่อยเพิ่มความเป็นอิสระเฉพาะเมื่อจำเป็นจริงๆ:",
        bulletsTh: [
          "1) Deterministic Code (ไม่ต้องใช้ AI) → 2) Prompt Chaining (ต่อขั้นทีละสเต็ป) → 3) Routing (ใช้โมเดลราคาถูกคัดแยกงานไปหาโมเดลเฉพาะทาง)",
          "4) Parallelization: แตกงานขนานด้วย Promise.all ทั้งแบบ Sectioning (แยกส่วนตรวจพร้อมกัน) และ Voting (โหวตคำตอบหลายรอบเพื่อลดความผิดพลาด)",
          "5) Orchestrator-Workers (ตัววางแผนแตกงานย่อย) → 6) Evaluator-Optimizer (วนตรวจแก้โดยจำกัด MAX_ITERATIONS = 3) → 7) Autonomous Loops ที่ต้องมีเพดาน stopWhen: isStepCount(n) เสมอ",
        ],
      },
      {
        headingTh: "2. Cost-Aware Tier Routing",
        bodyTh:
          "เนื่องจาก Output/Thinking Token ของโมเดล Flagship แพงกว่าโมเดล Router ถึง 40–80 เท่า การวางโมเดลเล็ก (เช่น claude-haiku-5.5 หรือ gpt-6-luna ราคา $0.10/$0.50) ไว้ด่านหน้าเพื่อคัดกรองและส่งต่องานยากไปโมเดลใหญ่เฉพาะเมื่อจำเป็น จะช่วยประหยัดงบได้มหาศาลโดยคุณภาพไม่ตก",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่าง Parallel Sectioning ด้วย Promise.all + Vercel AI SDK v7",
      lang: "typescript",
      code: `import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

export async function reviewPullRequestInParallel(diff: string) {
  const fastModel = openai("gpt-6-luna");
  // แยกมุมมองตรวจ 2 ด้านพร้อมกัน แทนที่จะให้ Agent วนลูปเดาเอง
  const [security, performance] = await Promise.all([
    generateText({
      model: fastModel,
      instructions: "ตรวจหาเฉพาะช่องโหว่ความปลอดภัย (Auth, SQLi, XSS)",
      prompt: diff,
    }),
    generateText({
      model: fastModel,
      instructions: "ตรวจหาเฉพาะปัญหา N+1 Query และ Memory Leak",
      prompt: diff,
    }),
  ]);
  return { security: security.text, performance: performance.text };
}`,
    },
    doListTh: [
      "เริ่มออกแบบด้วย Chaining, Routing หรือ Parallel Promise.all ก่อนเสมอ",
      "กำหนดเพดานรอบสูงสุด (MAX_ITERATIONS = 3 หรือ stopWhen: isStepCount(n)) ทุกครั้งที่มีลูป",
    ],
    dontListTh: [
      "อย่าใช้ Autonomous Loop กับงานที่เขียน If-Else หรือ Workflow ตรงไปตรงมาได้",
      "อย่าใช้โมเดล Flagship กับทุกขั้นตอนย่อยที่โมเดล Router ทำได้ดีเท่ากัน",
    ],
    keyTakeawayTh:
      "Workflow ที่คุมเส้นทางได้แน่นอนชนะ Agent อิสระทั้งด้านความเร็ว ต้นทุน และความน่าเชื่อถือ — จงเพิ่ม Autonomy เท่าที่จำเป็นเท่านั้น",
  },

  "m02-l2": {
    whyItMattersTh:
      "เมื่อทีมใช้ AI Coding Agent หลายตัวร่วมกันใน Repo เดียว (เช่น Claude Code, Codex, Cursor, Antigravity) หากไม่มีไฟล์บริบทกลางที่เป็นมาตรฐานเดียวกัน Agent จะเดาสไตล์โค้ดและคำสั่งทดสอบผิดซ้ำๆ ทุกครั้งที่เปิดเซสชันใหม่",
    sections: [
      {
        headingTh: "1. มาตรฐาน AGENTS.md ของ Linux Foundation (AAIF)",
        bodyTh:
          "สเปก AGENTS.md (ประกาศ 9 ธ.ค. 2025) กำหนดวิธีวางไฟล์คู่มือสำหรับ Agent ไว้ใน Git Repo โดยใน Monorepo ระบบจะยึดไฟล์ที่อยู่ใกล้โฟลเดอร์ทำงานที่สุด (Nearest-File Precedence) เพื่อให้แต่ละแพ็กเกจมีกฎเฉพาะตัวได้",
        bulletsTh: [
          "เกณฑ์ความยาว <200 บรรทัด: แม้สเปกไม่ได้บังคับเป็น Hard Limit แต่จากการทดสอบจริง หากเกิน ~200 บรรทัดจะเกิด Context Dilution จน Agent เริ่มลืมกฎท้ายไฟล์",
          "เพดานเฉพาะเครื่องมือ: OpenAI Codex จำกัดที่ 32 KiB, Cursor ใช้ .cursor/rules/*.mdc (<500 บรรทัด)",
          "การเปลี่ยนผ่าน CLI ปี 2026: Gemini CLI แบบฟรี/Pro ปิดให้บริการตั้งแต่ 18 มิ.ย. 2026 เปลี่ยนมาใช้ Antigravity CLI (agy) หรือ Claude Code แทน",
        ],
      },
      {
        headingTh: "2. กับดัก CLAUDE.local.md Shadowing",
        bodyTh:
          "ใน Claude Code v2.1.277 หากมีไฟล์ CLAUDE.local.md อยู่ในโฟลเดอร์ ไฟล์นี้อาจไปบัง (Shadow) ไม่ให้โหลดกฎจาก AGENTS.md วิธีแก้คือใส่คำสั่ง @AGENTS.md ไว้ด้านบนเพื่อนำเข้ากฎกลางอย่างชัดเจน",
      },
    ],
    codeExample: {
      titleTh: "โครงสร้าง AGENTS.md แบบกระชับ (<200 บรรทัด) ที่ใช้งานได้จริงในทีมเว็บ",
      lang: "markdown",
      code: `# AGENTS.md — กฎการทำงานของ AI ในโปรเจกต์นี้

## Stack & Commands
- Runtime: Node.js 22+ (ESM), Next.js 15 App Router, TypeScript strict
- Verify before finishing: \`bun run build\` และ \`bun test\`

## Architecture Rules
- ห้ามเรียก LLM API จาก Client Component เด็ดขาด (ต้องผ่าน Route Handler เท่านั้น)
- ใช้ Zod ตรวจสอบทุก Request Body และ LLM Structured Output

## Safety Boundaries
- ห้ามแก้ไฟล์ migration ที่รันไปแล้วบน production
- ห้าม commit ไฟล์ .env หรือ API Key`,
    },
    doListTh: [
      "เขียน AGENTS.md ให้สั้น กระชับ (<200 บรรทัด) เน้นคำสั่ง build/test และข้อห้ามสำคัญ",
      "ใน Monorepo วางกฎรวมที่ root และวางกฎเฉพาะบริการในแต่ละ sub-package",
    ],
    dontListTh: [
      "อย่าคัดลอกคู่มือทั้งบริษัทมายัดลง AGENTS.md จนเกิน 200 บรรทัดและกิน Context เปล่า",
      "อย่าลืมเช็กการ import @AGENTS.md หากทีมใช้ CLAUDE.local.md ควบคู่กัน",
    ],
    keyTakeawayTh:
      "AGENTS.md ที่ดีต้องสั้น (<200 บรรทัด), ชัดเจน และบอกคำสั่งตรวจสอบ (Verify) ที่รันได้จริง เพื่อให้ Agent ทุกค่ายทำงานในมาตรฐานเดียวกัน",
  },

  "m02-l3": {
    whyItMattersTh:
      "ถ้าคุณใส่คู่มือทุกกระบวนการทำงานลงใน System Prompt ตั้งแต่เริ่มแชต โมเดลจะเสีย Token ไปหลายหมื่นตั้งแต่ยังไม่ได้ถามอะไร มาตรฐาน SKILL.md แก้ปัญหานี้ด้วยการโหลดความรู้แบบ 3 ชั้นตามความจำเป็น (Progressive Disclosure)",
    sections: [
      {
        headingTh: "1. โครงสร้าง 3-Tier Progressive Disclosure ของ SKILL.md",
        bodyTh:
          "มาตรฐาน Agent Skills ของ Linux Foundation Projects แยกการโหลดบริบทออกเป็น 3 ระดับ เพื่อประหยัด Token สูงสุด:",
        bulletsTh: [
          "ชั้นที่ 1 (Boot — ~100 Tokens): โหลดเฉพาะ YAML Frontmatter (name + description) ของทุก Skill เพื่อให้ Agent รู้ว่ามีทักษะอะไรให้หยิบใช้บ้าง",
          "ชั้นที่ 2 (On Trigger): เมื่อคำขอผู้ใช้ตรงกับ description ค่อยโหลดเนื้อหา Markdown เต็มของ SKILL.md เข้ามา",
          "ชั้นที่ 3 (On Demand): เรียกใช้ไฟล์ประกอบในโฟลเดอร์ scripts/, references/ และ assets/ เฉพาะตอนลงมือทำจริง",
        ],
      },
      {
        headingTh: "2. การตรวจสอบและจูน Trigger Description แบบ 60/40",
        bodyTh:
          "ความแม่นยำว่า Skill จะถูกเรียกถูกเวลาหรือไม่ ขึ้นอยู่กับช่อง description ใน Frontmatter ใช้ CLI skills-ref validate เพื่อตรวจโครงสร้าง และทดสอบกับชุดคำถามจำลองแบบ 60/40 (60% ชุดปรับจูน / 40% ชุดทดสอบจริง) โดยตั้งเป้า Precision และ Recall มากกว่า 90%",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างโครงสร้างไฟล์ SKILL.md มาตรฐาน LF Projects",
      lang: "markdown",
      code: `---
name: pg-hybrid-rag-audit
description: Use when auditing or optimizing PostgreSQL pgvector HNSW queries, RLS policies, or RRF hybrid search performance. Do not use for general frontend CSS tasks.
---

# PostgreSQL Hybrid RAG Audit

## Steps
1. ตรวจว่าคอลัมน์ใช้ \`halfvec\` และ HNSW index เรียงแบบ ASC เสมอ
2. รัน \`EXPLAIN (ANALYZE, BUFFERS)\` เพื่อยืนยันว่าไม่ตกไปเป็น Seq Scan
3. ตรวจว่าเปิด \`FORCE ROW LEVEL SECURITY\` และตั้งค่า \`SET LOCAL app.tenant_id\` ใน Transaction`,
    },
    doListTh: [
      "เขียน description ให้ระบุชัดทั้ง 'เมื่อไหร่ควรใช้' และ 'เมื่อไหร่ไม่ควรใช้'",
      "แยกสคริปต์และตารางอ้างอิงขนาดใหญ่ไปไว้ใน scripts/ และ references/ แทนที่จะยัดลงไฟล์หลัก",
    ],
    dontListTh: [
      "อย่าเขียน Frontmatter ยาวเกินจำเป็น เพราะจะถูกโหลดทุกครั้งที่เปิดเซสชัน",
      "อย่าปล่อย Skill ขึ้นทีมโดยไม่รัน skills-ref validate และทดสอบ Trigger False Positive",
    ],
    keyTakeawayTh:
      "SKILL.md ช่วยให้ Agent พกพาคู่มือเฉพาะทางได้เป็นสิบเรื่องโดยกิน Token ตอนเริ่มแค่ ~100 Tokens ต่อเรื่องผ่านการโหลดแบบ 3 ชั้น",
  },

  "m02-l4": {
    whyItMattersTh:
      "เมื่อปล่อยให้ Coding Agent ทำงานยาวข้ามหลายเซสชันโดยไม่มีโครงสร้างรองรับ มันมักเจอ 4 อาการพังยอดฮิต: รีบประกาศว่าเสร็จทั้งที่ยังไม่ครบ, ทิ้งโค้ดพังไว้โดยไม่จดบันทึก, เสียเวลาไล่อ่านไฟล์เดิมซ้ำ และไม่เคยเปิดเบราว์เซอร์ตรวจหน้าตา UI จริง",
    sections: [
      {
        headingTh: "1. Workspace Artifacts & พิธีการส่งไม้ต่อ 6 ขั้น (Handoff Protocol)",
        bodyTh:
          "แนวทาง Harness Design จาก Anthropic กำหนดให้มีไฟล์ควบคุมสถานะติดอยู่ใน Repo เพื่อให้ Agent ที่เปิดเซสชันใหม่ต่อยอดงานได้ทันทีโดยไม่ต้องเดา:",
        bulletsTh: [
          "init.sh: สคริปต์เดียวสำหรับบูต Environment, เช็ก Dependency และรัน Smoke Test",
          "feature_list.json: รายการฟีเจอร์พร้อมสถานะ pass/fail ที่ห้ามลบหรือแก้เกณฑ์เอง",
          "claude-progress.txt + Git Rollback Checkpoints: บันทึกสิ่งที่ทำเสร็จและจุดที่ติดค้างก่อนจบทุกรอบ พร้อม commit จุดย้อนกลับที่รันผ่านเสมอ",
        ],
      },
      {
        headingTh: "2. แยกบทบาท 3 ตัวตน: Planner / Generator / Evaluator",
        bodyTh:
          "หากให้โมเดลตัวเดียวทั้งเขียนโค้ดและตรวจงานตัวเอง มันจะเกิดความลำเอียงเข้าข้างตัวเอง (Leniency Bias) การแยกบทบาทเป็น Planner (วางสเปก) → Generator (เขียนโค้ดใน Docker Container ที่จำกัดสิทธิ์) → Evaluator (เปิด Playwright MCP ตรวจ UI และรันเทสต์จริง) ช่วยยกระดับคุณภาพงานอัตโนมัติได้อย่างชัดเจน",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างโครงสร้าง feature_list.json สำหรับคุมงาน Agent ข้ามเซสชัน",
      lang: "json",
      code: `[
  {
    "id": "feat-01",
    "description": "หน้า /modules/[slug] แสดงผลบนมือถือ 390px โดยไม่มี horizontal overflow",
    "verification": "playwright check scrollWidth <= innerWidth",
    "passes": true
  },
  {
    "id": "feat-02",
    "description": "ปุ่มติ๊กเรียนจบต้องบันทึกใน localStorage และคงอยู่หลัง reload",
    "verification": "e2e test reload persistence",
    "passes": false
  }
]`,
    },
    doListTh: [
      "บังคับให้ Agent รัน init.sh และอ่าน feature_list.json ทุกครั้งที่เริ่มเซสชันใหม่",
      "รัน Autonomous Coding Harness ใน Docker Container ที่แยกสิทธิ์และจำกัด Outbound Network",
    ],
    dontListTh: [
      "อย่าให้ Agent ตัวที่เขียนโค้ดเป็นคนประเมินให้คะแนน UI ตัวเองโดยไม่มี Playwright ตรวจจริง",
      "อย่าปล่อยให้ Agent ปิดงานโดยไม่มี Git Commit ที่ผ่านการ build และ test",
    ],
    keyTakeawayTh:
      "Agent ที่ทำงานยาวได้จริงต้องมี 'ความจำภายนอก' (feature_list.json, init.sh, Git) และต้องแยกคนเขียนโค้ดออกจากคนตรวจงาน",
  },

  "m02-l5": {
    whyItMattersTh:
      "นักพัฒนาเว็บไม่จำเป็นต้องเขียนโค้ดเชื่อมต่อ OAuth ของ SaaS 9,000 ตัวเองตั้งแต่ศูนย์ การใช้เครื่องมือ Visual Plumbing อย่าง n8n และ Zapier MCP มาเป็นตัวรับ Webhook และด่านขออนุมัติ (HITL) ช่วยประหยัดเวลาสร้างระบบได้หลายสัปดาห์",
    sections: [
      {
        headingTh: "1. n8n Queue Mode & รูปแบบ HITL แบบแยก 2 Workflow",
        bodyTh:
          "สำหรับงานจริงต้องรัน n8n ในโหมด Queue Mode (Redis + PostgreSQL + Worker Scaling) และใช้ Code Node ล้างข้อมูล (Sanitize) แบบแน่นอนก่อนส่งเข้า LLM รวมถึงแยก Workflow ด่านขออนุมัติ (เช่น ส่งปุ่มเข้า Slack แล้วพักรอ) ออกเป็น 2 Workflow เพื่อไม่ให้ Worker ค้างรอจนหน่วยความจำเต็ม",
        bulletsTh: [
          "ข้อจำกัดสัญญาอนุญาต (Sustainable Use License - SUL): n8n ใช้งานภายในองค์กรได้ฟรี แต่ห้ามนำไปห่อขายเป็น Multi-Tenant SaaS โดยไม่มีไลเซนส์ Enterprise",
          "Google Workspace Studio: เชื่อมต่อ Flow แบบ 'Ask NotebookLM' (ซึ่งเปลี่ยนชื่อเป็น Gemini Notebook ตั้งแต่ 16 ก.ค. 2026) สำหรับงานสรุปเอกสารใน Drive",
        ],
      },
      {
        headingTh: "2. Zapier MCP (Streamable HTTP)",
        bodyTh:
          "Zapier MCP เปิดให้ Agent เรียกใช้แอป SaaS กว่า 9,000 แอปผ่าน 15 Static Meta-Tools บนโปรโตคอล Streamable HTTP แต่มีข้อจำกัดที่ต้องรู้: ยังไม่รองรับ Cursor-paginated read_bulk หรือ Async Callbacks และโควตางานฟรีช่วงโปรโมชันจะสิ้นสุดวันที่ 5 ม.ค. 2027 (ส่วน Zapier Next Gen Zaps เข้าช่วง Paid Beta ตั้งแต่ 1 ธ.ค. 2026)",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการคืนค่าสถานะที่ถูกต้องจาก Async Queue Tool (กัน Agent หลงคิดว่าเสร็จแล้ว)",
      lang: "typescript",
      code: `// กับดักที่พบบ่อย: ห้ามคืนค่า { status: "completed" } เมื่อส่งงานเข้าคิวรอคนอนุมัติ!
export async function requestSlackDeployApproval(prUrl: string, threadId: string) {
  await fetch(process.env.N8N_HITL_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prUrl, threadId }),
  });

  // ต้องคืนสถานะรออย่างชัดเจน เพื่อให้ Agent หยุดรอแทนที่จะไปทำขั้นถัดไป
  return {
    status: "pending_approval",
    threadId,
    message: "ส่งคำขออนุมัติเข้า Slack แล้ว กรุณารอการยืนยันจากผู้ดูแลระบบ",
  };
}`,
    },
    doListTh: [
      "ใช้ n8n/Zapier เป็นชั้นรับ Webhook, ล้าง Payload และส่งแจ้งเตือน Slack HITL",
      "คืนค่าสถานะ 'queued' หรือ 'pending_approval' จาก Async Tool เสมอ",
    ],
    dontListTh: [
      "อย่าเอา n8n SUL ไปทำระบบขายต่อแบบ Multi-Tenant SaaS โดยไม่ตรวจเงื่อนไขไลเซนส์",
      "อย่าเปิดสิทธิ์ Zapier MCP แบบกว้างทั้งองค์กรโดยไม่จำกัด Scope (เสี่ยง OWASP ASI03)",
    ],
    keyTakeawayTh:
      "ใช้ Visual SaaS Plumbing รับงานเชื่อมต่อ Webhook และด่านอนุมัติ HITL แล้วส่งต่อ Payload ที่สะอาดเข้ามาประมวลผลในโค้ด TypeScript",
  },

  "m02-l6": {
    whyItMattersTh:
      "งานธุรกิจจริงไม่ได้จบใน 3 วินาที บางครั้งต้องหยุดรอหัวหน้ากดอนุมัติข้ามวันแล้วกลับมาทำต่อจากจุดเดิม บทนี้สอนวิธีผสาน Webhook เข้ากับ Stateful TypeScript Orchestrator ที่มี Checkpointer บน PostgreSQL และรอดจากบั๊กทำงานซ้ำซ้อน",
    sections: [
      {
        headingTh: "1. Event-Driven Handoff ด้วย thread_id และ Checkpointers",
        bodyTh:
          "เมื่อระบบภายนอก (เช่น n8n หรือ Slack) ส่ง Callback กลับมาหลังผู้ใช้กดอนุมัติ ระบบจะอ้างอิง thread_id เพื่อปลุกสถานะที่บันทึกไว้ใน PostgreSQL ขึ้นมาทำงานต่อได้ทันที โดยมี Runtime หลักในสาย TypeScript ได้แก่ LangGraph.js (StateGraph, interrupt() / Command({ resume }), recursionLimit) และ Mastra v1.0 (suspend/resume)",
      },
      {
        headingTh: "2. กับดักใหญ่ที่สุดของ interrupt(): Node-Restart Idempotency",
        bodyTh:
          "ใน LangGraph.js เมื่อระบบ Resume หลังผ่านจุด interrupt() โหนดที่ถูกพักไว้จะถูกรันใหม่ตั้งแต่บรรทัดแรกของโหนดนั้น! หากคุณวาง Side Effect (เช่น ตัดบัตรเครดิต หรือส่งอีเมล) ไว้ *ก่อน* บรรทัด interrupt() คำสั่งนั้นจะถูกยิงซ้ำ 2 รอบทันที วิธีป้องกันคือแยก Side Effect ออกเป็นอีกโหนด หรือล็อกด้วย Idempotency Lock (ea_locks) บนฐานข้อมูล",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างการวาง interrupt() อย่างปลอดภัยไม่ให้ยิง Side Effect ซ้ำ 2 รอบ",
      lang: "typescript",
      code: `// รูปแบบที่ถูกต้อง: แยกโหนด "ขออนุมัติ" ออกจากโหนด "ลงมือทำจริง"
async function approvalGateNode(state: { prUrl: string }) {
  // ไม่มี Side Effect ก่อน interrupt() — ปลอดภัยแม้น Node ถูกรันซ้ำตอน Resume
  const decision = interrupt({
    action: "merge_pr",
    prUrl: state.prUrl,
  });
  return { approved: decision === "approve" };
}

async function executeMergeNode(state: { prUrl: string; approved: boolean; idempotencyKey: string }) {
  if (!state.approved) return { status: "halted" };
  // ตรวจ Idempotency Key ใน DB (ea_locks) ก่อนยิง API ภายนอกทุกครั้ง
  return mergePullRequestIdempotent(state.prUrl, state.idempotencyKey);
}`,
    },
    doListTh: [
      "แยกโหนด interrupt() ออกจากโหนดที่ทำ Side Effect และใช้ Idempotency Key ทุกครั้ง",
      "กำหนด recursionLimit และ timeout ชัดเจนเพื่อกันลูปไม่รู้จบ (OWASP LLM06)",
    ],
    dontListTh: [
      "ห้ามวางคำสั่งยิง API แก้ไขข้อมูลหรือส่งแจ้งเตือนไว้ก่อนบรรทัด interrupt() ในโหนดเดียวกัน",
      "อย่าเก็บสถานะ Workflow ไว้แค่ใน RAM ของเซิร์ฟเวอร์หากต้องรอการอนุมัติข้ามชั่วโมงหรือข้ามวัน",
    ],
    keyTakeawayTh:
      "การพัก-ทำต่อด้วย thread_id และ PostgreSQL Checkpointer ทำให้แอป AI รองรับ HITL ข้ามวันได้จริง แต่ต้องออกแบบทุกโหนดให้ Idempotent เสมอ",
  },
};
