import type { ModuleContent } from "../types";

export const module02: ModuleContent = {
  slug: "02-ai-planning-workflow",
  code: "M02",
  canonicalNumber: 2,
  sequencePosition: 3,
  phase: 1,
  phaseLabelTh: "เฟส 1 · ปูรากฐานวิศวกรรม AI (เรียนต่อจาก M3)",
  accent: "teal",
  heroImage: "/images/phase-1-foundations.jpg",
  titleTh: "การวางแผนและออกแบบ AI Workflow & Coding Harnesses",
  titleEn: "AI Planning & Workflow Design",
  subtitleTh:
    "แทนที่ Agent Loop แบบไร้กรอบด้วย 5 Composable Patterns, ไฟล์บริบท AGENTS.md & SKILL.md, Coding Harness ระยะยาว และระบบอัตโนมัติแบบมีคนอนุมัติ (HITL)",
  hours: 16,
  estimatedReadMin: 10,
  readingGuide: {
    whoShouldReadTh: "เรียนต่อจาก Module 03 เพื่อให้ Agent ของคุณมีข้อมูลอ้างอิงที่เชื่อถือได้ก่อนเริ่มออกแบบ Workflow อัตโนมัติ",
    focusPointsTh: [
      "เลือก Pattern ที่เรียบง่ายและควบคุมได้มากที่สุดก่อน (Chain → Router → Parallel → Orchestrator → Autonomous)",
      "วิธีเขียน AGENTS.md ให้สั้นกว่า 200 บรรทัด และแพ็ก SKILL.md แบบ Progressive Disclosure",
      "การออกแบบ Coding Harness (feature_list.json, init.sh, Playwright MCP) และ HITL Approval Gates",
    ],
    skippableTh: "ถ้ายังไม่ใช้ n8n หรือ Zapier ในงานประจำ สามารถเน้นบท 2.1–2.4 ซึ่งเป็นแกนหลักสำหรับสร้าง Agent ด้วย TypeScript ก่อนได้",
  },
  tocGuide: [
    { id: "scope", titleTh: "ขอบเขตและเป้าหมาย", guideTh: "แยกชัดเจนระหว่าง Workflow Design กับ App Build" },
    { id: "lessons", titleTh: "โครงสร้าง 6 บทเรียนย่อย", guideTh: "ไล่จาก Pattern พื้นฐานสู่ Hybrid Automation" },
    { id: "architecture", titleTh: "สถาปัตยกรรม Spec-to-PR & 5 กับดัก", guideTh: "ระวัง CLAUDE.local.md shadowing และ interrupt() ซ้ำ" },
    { id: "comparison", titleTh: "เปรียบเทียบเครื่องมือ Workflow", guideTh: "AI SDK v7 vs n8n vs Zapier MCP vs LangGraph/Mastra" },
    { id: "security", titleTh: "OWASP 2026 (รหัสที่แก้แล้ว) & สัญญาอนุญาต", guideTh: "ข้อควรระวัง n8n SUL และวันหมดโปร Zapier" },
    { id: "project", titleTh: "แบบฝึกหัด & Milestone 3", guideTh: "สเปก Spec-to-PR Harness + เกณฑ์ผ่าน Gate 2" },
    { id: "gaps", titleTh: "ช่องว่างที่ต้องตรวจเพิ่ม & แหล่งอ้างอิง", guideTh: "จุดที่ยังรอเอกสารทางการ (CLI Sandboxing, Mastra v1)" },
  ],
  prerequisitesTh: [
    "จบ Module 01 (Context Engineering, Zod) และ Module 03 (Hybrid RAG & MCP)",
    "ใช้งาน Git Branching / Pull Requests คล่อง",
    "ติดตั้ง Docker (สำหรับรัน n8n Queue Mode และ Sandbox แยกอิสระ)",
  ],
  stackTags: ["Vercel AI SDK v7", "AGENTS.md", "SKILL.md (skills-ref)", "Playwright MCP", "n8n v2.6+", "Zapier MCP", "Docker"],
  inScopeTh: [
    "สเปกตรัมความอิสระ 7 ระดับ และ 5 Composable Patterns ของ Anthropic",
    "มาตรฐาน Linux Foundation AGENTS.md และ Agent Skills (SKILL.md + 60/40 Trigger Tuning)",
    "Coding Harnesses ระยะยาว: Planner / Generator / Evaluator + feature_list.json + init.sh + Playwright MCP",
    "Hybrid SaaS Plumbing (n8n Queue Mode, Zapier MCP Streamable HTTP, Workspace Studio) + Stateful TypeScript Agents",
  ],
  deferredTh: [
    "Token Economics และ Prompt Caching พื้นฐาน → Module 01",
    "PostgreSQL Hybrid RAG และ Knowledge MCP → Module 03",
    "Full-Stack Generative UI, ToolLoopAgent และสร้าง Stateless MCP Server → Module 07",
    "CI Promptfoo Red Teaming เต็มรูปแบบ → Module 08",
  ],
  lessons: [
    {
      id: "m02-l1",
      code: "2.1",
      titleTh: "Deterministic Workflows vs. Autonomous Loops",
      hours: 2.5,
      summaryTh: "เลือกสถาปัตยกรรมที่ง่ายและคาดเดาได้ที่สุดจาก 5 Composable Patterns ของ Anthropic พร้อมตั้งเพดานรอบ",
      keyConcepts: ["Chaining / Routing / Parallel Voting (Promise.all)", "Orchestrator-Workers", "Evaluator-Optimizer (MAX_ITERATIONS = 3)", "stopWhen: isStepCount(n)"],
    },
    {
      id: "m02-l2",
      code: "2.2",
      titleTh: "วิศวกรรมบริบทระดับ Repo (AGENTS.md)",
      hours: 2.5,
      summaryTh: "เขียนคู่มือ Repo มาตรฐาน Linux Foundation ที่ Agent ทุกตัวอ่านเข้าใจตรงกันโดยไม่เปลืองบริบท",
      keyConcepts: ["AGENTS.md <200 บรรทัด (Heuristic)", "Monorepo Nearest-File Precedence", "แก้กับดัก CLAUDE.local.md ด้วย @AGENTS.md", "Antigravity CLI (agy) แทน Gemini CLI Free"],
    },
    {
      id: "m02-l3",
      code: "2.3",
      titleTh: "สร้างและจูน Agent Skills แบบพกพา (SKILL.md)",
      hours: 3.0,
      summaryTh: "แพ็กขั้นตอนการทำงานซ้ำเป็น Skill แบบ Progressive Disclosure โหลดเฉพาะส่วนที่จำเป็น",
      keyConcepts: ["~100 Tokens Metadata → Body → Scripts", "ตรวจสอบด้วย skills-ref validate", "60/40 Train/Validation Trigger Tuning", "เป้าหมาย Precision/Recall >90%"],
    },
    {
      id: "m02-l4",
      code: "2.4",
      titleTh: "Coding Harnesses ระยะยาว (Plan-Build-Verify)",
      hours: 3.0,
      summaryTh: "ป้องกัน Agent ประกาศเสร็จก่อนเวลาหรือทำโค้ดพังข้ามเซสชันด้วยไฟล์ติดตามสถานะและ QA อัตโนมัติ",
      keyConcepts: ["feature_list.json & claude-progress.txt", "init.sh & Git Rollback Checkpoints", "แยกบทบาท Planner / Generator / Evaluator", "ตรวจสอบหน้าเว็บจริงด้วย Playwright MCP"],
    },
    {
      id: "m02-l5",
      code: "2.5",
      titleTh: "Visual SaaS Plumbing: n8n, Zapier MCP & Workspace Studio",
      hours: 2.5,
      summaryTh: "ใช้เครื่องมือ Visual เชื่อม Webhook และระบบอนุมัติ Slack โดยรู้ข้อจำกัดลิขสิทธิ์และโควตา",
      keyConcepts: ["n8n Queue Mode (Redis + PostgreSQL)", "Decoupled 2-Workflow HITL", "Zapier MCP (15 Static Meta-Tools)", "n8n Sustainable Use License (SUL)"],
    },
    {
      id: "m02-l6",
      code: "2.6",
      titleTh: "สถาปัตยกรรมลูกผสม: Glue Automation + Stateful Code Agents",
      hours: 2.5,
      summaryTh: "ส่งต่อสถานะด้วย thread_id จาก Webhook เข้าสู่ Stateful Runtime (LangGraph.js / Mastra) อย่างปลอดภัย",
      keyConcepts: ["thread_id Checkpointing", "LangGraph.js interrupt() & Command({ resume })", "Idempotency Lock (ea_locks)", "recursionLimit ป้องกันกราฟวนลูป"],
    },
  ],
  architectureTitleTh: "สถาปัตยกรรม Hybrid Spec-to-PR Harness (มี HITL คั่นกลาง)",
  architectureFlow: `[GitHub Webhook / n8n Trigger] (Sanitize Payload + Auth)
               │
               ▼
[TypeScript Planning Runtime (AI SDK v7 / StateGraph)]
   ├── อ่านข้อมูลอ้างอิง (M3 RAG) + AGENTS.md + SKILL.md
   └── สร้าง Spec โครงสร้างชัดเจน (Output.object + Zod)
               │
               ▼
[HITL Approval Gate (Slack / UI)] ──► ปฏิเสธ: หยุดและบันทึก Log
   │ อนุมัติ (Resume ผ่าน thread_id)
   ▼
[Isolated Docker Harness: init.sh + feature_list.json + Git Checkpoint]
   └──► Generator เขียนโค้ด ──► Playwright MCP ตรวจ QA ──► เปิด PR`,
  traps: [
    {
      titleTh: "กับดัก 1 · ใช้ Autonomous Loop กับงานที่เขียนโค้ดปกติได้",
      detailTh: "Output/Thinking Token แพงกว่า Input ~5 เท่า การปล่อย Agent วนคิดเองกับงานที่ทำ Router หรือ Chain ได้จะเผางบและทำให้ผลลัพธ์ไม่นิ่ง",
    },
    {
      titleTh: "กับดัก 2 · CLAUDE.local.md บัง AGENTS.md โดยไม่รู้ตัว",
      detailTh: "ใน Claude Code v2.1.277 ไฟล์ CLAUDE.local.md อาจบังกฎใน AGENTS.md ต้องระบุ @AGENTS.md import ให้ชัดเจน",
    },
    {
      titleTh: "กับดัก 3 · LangGraph.js interrupt() รันโค้ดหัวโหนดซ้ำตอน Resume",
      detailTh: "เมื่อ Resume หลัง interrupt() โหนดเดิมจะเริ่มรันใหม่ตั้งแต่บรรทัดแรก หากมีคำสั่งส่งอีเมลหรือแก้ DB ก่อน interrupt() จะถูกรันเบิ้ล ต้องกั้นด้วย Idempotency Lock (ea_locks)",
    },
    {
      titleTh: "กับดัก 4 · กฎ <200 บรรทัดของ AGENTS.md เป็น Heuristic ไม่ใช่ Hard Spec",
      detailTh: "สเปก AAIF ไม่ได้จำกัดบรรทัด แต่การเขียนเกิน ~200 บรรทัดทำให้บริบทเจือจางและ Agent เริ่มหลุดคำสั่ง",
    },
    {
      titleTh: "กับดัก 5 · Tool แบบ Queue ตอบกลับว่า 'completed'",
      detailTh: "งาน Async ต้องคืนสถานะ 'queued / pending_approval' เท่านั้น มิฉะนั้น Agent จะเข้าใจผิดว่างานเสร็จสมบูรณ์แล้ว",
    },
  ],
  comparison: {
    titleTh: "เปรียบเทียบเครื่องมือควบคุม Workflow",
    headers: ["เครื่องมือ", "จุดเด่นที่เหมาะที่สุด", "ข้อจำกัด / ข้อควรระวัง"],
    rows: [
      ["Vercel AI SDK v7", "Chain, Router, Parallel Voting และ Output.object()", "Stateless โดยพื้นฐาน ต้องคู่กับ WorkflowAgent หรือ Checkpointer เมื่อพักรอนาน"],
      ["n8n (Self-Hosted Queue)", "รับ Webhook, แจ้งเตือน Slack HITL, สเกลด้วย Redis/PG", "ติด Sustainable Use License (ห้ามนำไปขายเป็น SaaS Multi-tenant)"],
      ["Zapier MCP", "ต่อแอป SaaS กว่า 9,000 แอปผ่าน 15 Meta-Tools", "ไม่มี cursor read_bulk / async callback; โปรฟรีหมดเขต 5 ม.ค. 2027"],
      ["LangGraph.js / Mastra", "กราฟวนซ้ำ (Cyclic Graph) และพักรอหลายวันผ่าน thread_id", "ซับซ้อนกว่า Thin SDK ต้องตั้ง recursionLimit และคุม Idempotency"],
    ],
  },
  securityAndCaveatsTh: [
    "OWASP 2026 (ปรับรหัสให้ถูกต้องตาม STACK-LOCK): ป้องกัน LLM03 Excessive Agency ด้วย HITL Approval และ Step Ceiling, ป้องกัน ASI05 RCE ด้วย Docker Container และตรวจ ASI03/ASI06 ไม่ให้ Token ของ Zapier MCP ถูกฝัง Backdoor",
    "Gemini CLI Free/Pro Tier ยุติบริการเมื่อ 18 มิ.ย. 2026 ให้ใช้ Antigravity CLI (agy) หรือ Claude Code แทน",
    "Zapier Next Gen Zaps เริ่มคิดค่าบริการ 1 ธ.ค. 2026 และโปรโมชันฟรีของ Zapier MCP สิ้นสุด 5 ม.ค. 2027",
  ],
  drillsTh: [
    "รีแฟกเตอร์ Agent ที่วน Loop อิสระให้เป็น Deterministic Router + Parallel Voting",
    "เขียน root AGENTS.md (<200 บรรทัด) และทดสอบลำดับความสำคัญใน Monorepo",
    "สร้างโฟลเดอร์ SKILL.md พร้อมสคริปต์ และตรวจให้ผ่าน skills-ref + จูนชุดทดสอบ 60/40",
    "ต่อ n8n Webhook เข้ากับปุ่มอนุมัติบน Slack ก่อนให้ Agent แก้ไขข้อมูลจริง",
  ],
  milestone: {
    id: "milestone-3",
    code: "Milestone 3",
    titleTh: "Spec-to-PR Developer Workflow Harness",
    deliverableTh:
      "ระบบลูกผสมรับ GitHub Issue ผ่าน n8n → Planning Agent สร้างสเปกโครงสร้างชัดเจน → ขอคนอนุมัติผ่าน Slack → บูต Docker Harness (init.sh, AGENTS.md, SKILL.md, feature_list.json) แก้โค้ด รันเทสต์ และเปิด PR",
    passRubricTh: "AGENTS.md <200 บรรทัด, SKILL.md ผ่าน skills-ref และทุกการเขียนภายนอกหยุดรอคนอนุมัติ",
    distinctionRubricTh: "จูน Trigger Precision/Recall >90% บนชุด 60/40, แยก Container ปลอดภัย และ Resume ผ่าน thread_id แบบ Idempotent",
  },
  openGapsTh: [
    "CLI Sandboxing Flags ล่าสุดของ Claude Code, Codex CLI และ Cursor ไม่มีรายละเอียดในเอกสารวิจัยต้นทาง",
    "API Signatures ฉบับเต็มและผล Benchmark เป็นกลางของ Mastra v1.0 เทียบกับ LangGraph.js",
    "รายงานจากฟอรัมเรื่องบั๊ก n8n v2.27.5 Native HITL Tool ยังรอการยืนยันจาก Changelog ทางการ",
  ],
  references: [
    { label: "Linux Foundation — AGENTS.md Specification", url: "https://agents.md/", groupTh: "Standards" },
    { label: "Agent Skills — SKILL.md Spec", url: "https://agentskills.io/specification", groupTh: "Standards" },
    { label: "Anthropic — Building Effective Agents", url: "https://www.anthropic.com/research/building-effective-agents", groupTh: "Anthropic" },
    { label: "Anthropic — Effective Harnesses for Long-Running Agents", url: "https://www.anthropic.com/research/effective-harnesses-for-long-running-agents", groupTh: "Anthropic" },
    { label: "Vercel AI SDK — Workflow Patterns", url: "https://ai-sdk.dev/docs/agents/workflows", groupTh: "Frameworks" },
    { label: "Zapier Help — What is Zapier MCP?", url: "https://help.zapier.com/hc/en-us/articles/48308034391821-What-is-Zapier-MCP", groupTh: "Automation" },
    { label: "n8n vs. LangGraph Comparison", url: "https://n8n.io/vs/langgraph/", groupTh: "Automation" },
  ],
};
