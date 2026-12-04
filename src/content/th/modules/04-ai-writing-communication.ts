import type { ModuleContent } from "../types";

export const module04: ModuleContent = {
  slug: "04-ai-writing-communication",
  code: "M04",
  canonicalNumber: 4,
  sequencePosition: 4,
  phase: 2,
  phaseLabelTh: "เฟส 2 · แทร็กประยุกต์เฉพาะทาง (แทร็ก A — Docs-as-Code)",
  accent: "amber",
  heroImage: "/images/phase-2-applied.jpg",
  titleTh: "การเขียนเอกสารวิศวกรรมและการสื่อสารด้วย AI (Docs-as-Code)",
  titleEn: "AI Writing & Communication",
  subtitleTh:
    "เขียนเอกสารครั้งเดียวให้ทั้งคนและ Coding Agent อ่านรู้เรื่อง ด้วย Diátaxis, MADR 4.0, พอร์ทัล /llms.txt v2 ที่รู้เท่าทันความจริง, Vale Linter ใน CI และกฎตรวจ PR 4 ขั้นตอน",
  hours: 12,
  estimatedReadMin: 9,
  readingGuide: {
    whoShouldReadTh: "เหมาะมากสำหรับ Tech Lead, DevOps และวิศวกรที่ต้องดูแลเอกสาร API, RFC/ADR และต้องการลดอาการ Coding Agent มั่วคำสั่ง",
    focusPointsTh: [
      "จัดหมวดเอกสารด้วย Diátaxis 4 ช่อง และลำดับการร่างด้วย AI (Reference → Explanation → How-To → Tutorials)",
      "ความจริงเชิงประจักษ์ของ /llms.txt (97% ไม่มีบอทเว็บอ่าน แต่มีประโยชน์ต่อ Coding Agent และต้องระวัง Slopsquatting 1.5%)",
      "วิธีตั้งค่า Vale ใน CI ให้พังเฉพาะ error และกฎตรวจ Docs PR 4 ขั้นตอนเพื่อผ่าน EU AI Act Art. 50(4)",
    ],
    skippableTh: "ถ้าทีมของคุณมีระบบจดบันทึกการประชุมอยู่แล้ว สามารถอ่านบท 4.4 แบบเร็วแล้วลงมือทำแล็บ Diátaxis + Vale CI ในบท 4.1–4.3 และ 4.5 ได้เลย",
  },
  tocGuide: [
    { id: "scope", titleTh: "ขอบเขตและเป้าหมาย", guideTh: "เปลี่ยนการเขียนเอกสารเป็นระบบ Docs-as-Code 2 กลุ่มเป้าหมาย" },
    { id: "lessons", titleTh: "โครงสร้าง 5 บทเรียนย่อย", guideTh: "Diátaxis → /llms.txt v2 → Vale → Meeting → PR Audit" },
    { id: "architecture", titleTh: "สายพาน Dual-Audience Docs & 5 กับดัก", guideTh: "รู้ทัน SEO Hype ของ /llms.txt และ Vale Exit Code" },
    { id: "comparison", titleTh: "เปรียบเทียบเครื่องมือ Docs & Meeting", guideTh: "VitePress vs Mintlify และ Notion Notetaker vs Gemini Meet" },
    { id: "security", titleTh: "Slopsquatting, Prompt Injection & กฎหมาย Art. 50(4)", guideTh: "ป้องกัน Coding Agent ติดตั้งแพ็กเกจปลอมจากเอกสาร" },
    { id: "project", titleTh: "แบบฝึกหัด & Milestone 4A", guideTh: "สร้างพอร์ทัลเอกสาร AI-Ready พร้อม Vale CI" },
    { id: "gaps", titleTh: "ช่องว่างที่ต้องตรวจเพิ่ม & แหล่งอ้างอิง", guideTh: "จุดที่ต้องเช็ก docs.vale.sh เพิ่ม (Tree-sitter & Views)" },
  ],
  prerequisitesTh: [
    "จบ Module 01 (Structured Outputs, Context Engineering)",
    "ใช้งาน Markdown, Git Pull Requests และ GitHub Actions พื้นฐานได้",
    "Node.js 22+ และติดตั้ง Vale CLI บนเครื่อง",
  ],
  stackTags: ["Diátaxis", "MADR 4.0", "@mermaid-js/mermaid-cli", "VitePress / Mintlify", "/llms.txt v2", "Vale CLI", "GitHub Actions"],
  inScopeTh: [
    "Docs-as-Code, Diátaxis 4 ช่อง, MADR 4.0 Architectural Decision Records และ Mermaid WCAG 2.2 AA ใน CI",
    "Dual-Audience Portals (/llms.txt v2, .md Mirrors, Docs MCP) พร้อมข้อเท็จจริงเชิงประจักษ์เรื่อง Bot Traffic",
    "การคุมสำนวนและคำศัพท์แบบ Deterministic ด้วย Vale CLI (IDE, GitHub Actions, Post-Edit Hooks)",
    "สังเคราะห์ Git Diff เป็น Changelog, การถอดบทประชุม (Notion Notetaker / Gemini Meet) และ 4-Pass PR Audit (EU AI Act Art. 50(4))",
  ],
  deferredTh: [
    "Prompt Engineering และ Caching พื้นฐาน → Module 01",
    "Agent Loops อัตโนมัติ → Module 02 · PostgreSQL Hybrid RAG → Module 03",
    "การสร้างสื่อภาพ/วิดีโอ/เสียง → Module 05 · Global Red Teaming & Art. 50(1)/(5) Banner → Module 08",
  ],
  lessons: [
    {
      id: "m04-l1",
      code: "4.1",
      titleTh: "Docs-as-Code, Diátaxis, MADR 4.0 และ Mermaid CI",
      hours: 2.5,
      summaryTh: "แยกเอกสารเป็น 4 ช่องไม่ปนกัน บันทึกการตัดสินใจด้วย MADR 4.0 และคอมไพล์แผนภาพ Mermaid ใน CI",
      keyConcepts: ["Tutorials / How-To / Reference / Explanation", "ลำดับร่าง AI: Reference → Explanation → How-To → Tutorials", "MADR 4.0 (docs/decisions/NNNN-*.md)", "@mermaid-js/mermaid-cli (mmdc) + WCAG 2.2 AA"],
    },
    {
      id: "m04-l2",
      code: "4.2",
      titleTh: "พอร์ทัลเอกสาร 2 กลุ่มเป้าหมาย (/llms.txt v2 & .md Mirrors)",
      hours: 2.5,
      summaryTh: "ส่งออกพื้นผิวที่เครื่องอ่านง่ายโดยหลีกเลี่ยง Context Rot และคัดเลือกปลั๊กอินที่ยังดูแลอยู่จริง",
      keyConcepts: ["/llms.txt v2 (สารบัญลิงก์ล้วน ไม่เทเนื้อหา)", "Per-Page .md Mirrors & Docs MCP", "VitePress / Mintlify (เลี่ยง Docusaurus Plugin ที่หยุดอัปเดต)", "สถิติจริง Ahrefs 97% & SE Ranking 0% SEO Lift"],
    },
    {
      id: "m04-l3",
      code: "4.3",
      titleTh: "ตรวจสำนวนอัตโนมัติแบบ Deterministic ด้วย Vale",
      hours: 2.5,
      summaryTh: "รัน Go CLI ออฟไลน์ตรวจคำศัพท์องค์กรและคำติดปาก AI ใน IDE และ GitHub Actions",
      keyConcepts: [".vale.ini, vale sync & Vocabularies (accept/reject)", "กฎ existence, substitution, occurrence, repetition, consistency", "เฉพาะระดับ error เท่านั้นที่ส่ง Exit Code 1 ใน CI", "vale-action & แพ็กเกจ vale-ai-tells"],
    },
    {
      id: "m04-l4",
      code: "4.4",
      titleTh: "การสังเคราะห์ Diff-to-Changelog และถอดบทประชุมวิศวกรรม",
      hours: 2.0,
      summaryTh: "แปลง Git Diff และบันทึกการประชุมเป็น RFC/ADR และ Release Notes โดยไม่ทำ Secret รั่ว",
      keyConcepts: ["Notion Notetaker (v4.7.0+ อัดเสียงระบบไร้ Bot)", "Gemini in Meet (Active-Capture Badges 2 ธ.ค. 2026)", "ขอความยินยอมด้วยวาจา (All-Party Consent)", "คัดกรอง API Key ออกจาก Transcript ก่อนแชร์"],
    },
    {
      id: "m04-l5",
      code: "4.5",
      titleTh: "ตรวจ Docs PR จาก AI 4 ขั้นตอน & กฎหมาย EU AI Act Art. 50(4)",
      hours: 2.5,
      summaryTh: "จับผิด CLI Flag ที่ AI มั่ว, เวอร์ชันที่ตกรุ่น และลิงก์หลักฐานที่ไม่ตรงประเด็นก่อน Merge",
      keyConcepts: ["Pass 1: Grounding · Pass 2: Flag/Version Drift", "Pass 3: Snippet Compile + 4 Evidence-Link Tests", "Pass 4: Human Editorial Sign-Off", "ข้อยกเว้น Editorial Responsibility ตาม Art. 50(4)"],
    },
  ],
  architectureTitleTh: "สายพานการผลิตเอกสาร 2 กลุ่มเป้าหมาย (Human + Coding Agent)",
  architectureFlow: `[Plain-Text Git Repo: Diátaxis + MADR 4.0 + Mermaid]
                       │
                       ▼  (Deterministic CI: Vale CLI + markdownlint + mmdc)
        ┌──────────────┴──────────────┐
        ▼                             ▼
[ฝั่งมนุษย์: HTML Portal]     [ฝั่งเครื่อง: /llms.txt v2 + .md Mirrors + Docs MCP]
                                      │
                                      ▼  (Coding Agent อ่านไปร่าง Docs PR)
                [4-Pass Human Verification & EU AI Act Art. 50(4) Sign-Off]`,
  traps: [
    {
      titleTh: "กับดัก 1 · เข้าใจผิดว่า /llms.txt ช่วยดัน SEO หรือ AI Overviews",
      detailTh: "ผลศึกษา Ahrefs (137K โดเมน) พบ 97% ไม่เคยถูกบอทเรียก, SE Ranking (300K โดเมน) พบ 0% Citation Lift และ Google ยืนยันว่าไม่ได้ใช้ /llms.txt — ทำไว้เพื่อ Coding Agent และ RAG เท่านั้น",
    },
    {
      titleTh: "กับดัก 2 · ยัดเอกสารทั้งเว็บลง /llms-full.txt ไฟล์เดียว",
      detailTh: "ไฟล์ยักษ์ทำให้ Context ของ Coding Agent ล้นและเกิด Context Rot ใช้ /llms.txt v2 เป็นดัชนีลิงก์สั้นๆ ชี้ไปหน้า .md ย่อยแทน",
    },
    {
      titleTh: "กับดัก 3 · คิดว่า Vale จะทำให้ CI พังทุก Alert",
      detailTh: "MinAlertLevel แค่คุมการแสดงผลบนจอ เฉพาะกฎระดับ error เท่านั้นที่จะส่ง Exit Code 1 ไปหยุด Merge (suggestion และ warning ไม่หยุด CI)",
    },
    {
      titleTh: "กับดัก 4 · ปลั๊กอินสร้าง /llms.txt ตรวจจับเนื้อหาล้าสมัยไม่ได้",
      detailTh: "ปลั๊กอินแค่แปลง Markdown ที่มีอยู่เป็นไฟล์ปลายทาง ไม่สามารถรู้ได้ว่าชื่อ Flag หรือ API ในโค้ดเปลี่ยนไปแล้ว",
    },
    {
      titleTh: "กับดัก 5 · ข้อความแจ้งเตือน Bot ประชุม ≠ ความยินยอมตามกฎหมาย",
      detailTh: "ในเขตอำนาจศาลที่บังคับ All-Party Consent ผู้จัดประชุมต้องขอความยินยอมด้วยวาจาจริง และลบ Secret ออกจาก Transcript เสมอ",
    },
  ],
  comparison: {
    titleTh: "เปรียบเทียบเครื่องมือพอร์ทัลเอกสารและถอดบทประชุม",
    headers: ["เครื่องมือ", "บทบาทหลัก", "ข้อควรระวังปลายปี 2026"],
    rows: [
      ["VitePress / Mintlify", "สร้าง Docs Portal + /llms.txt + .md Mirrors + Docs MCP", "VitePress ดูแลต่อเนื่อง · Mintlify OSS ฟรี 5,000 เครดิต/เดือน · เลี่ยง docusaurus-plugin-llms ที่ค้างตั้งแต่ ก.ค. 2025"],
      ["Vale CLI (vale-action)", "ตรวจสไตล์และคำศัพท์แบบ Offline ใน IDE และ CI", "ไม่ใช่ Grammar Engine ต้องตั้งระดับ error เพื่อบล็อก CI"],
      ["Notion Notetaker vs. Gemini Meet", "ถอดบทประชุมแบบแยกผู้พูดเพื่อสรุป ADR/RFC", "Notion Desktop v4.7.0+ ไร้ Bot (Business $20/ด., 10 ชม./วัน, ไม่ออฟไลน์) · Gemini แยกเป็นไฟล์ Docs รายครั้ง"],
    ],
  },
  securityAndCaveatsTh: [
    "OWASP LLM04 (Slopsquatting): รายงาน Cloud Security Alliance (6,214 โดเมนองค์กร) พบ ~1.5% ของ /llms.txt อ้างชื่อแพ็กเกจที่ยังไม่จดทะเบียน ซึ่ง Coding Agent เผลอสั่ง npm/pip install ทันทีเมื่อผู้โจมตีไปจดชื่อดักไว้ — ต้องเพิ่ม CI ตรวจว่าชื่อแพ็กเกจมีอยู่จริง",
    "OWASP LLM01: ผู้โจมตีซ่อน Prompt Injection ในคอมเมนต์ HTML (<!-- ... -->) หรือ YAML ในเอกสารสาธารณะ ต้องล็อก Branch Protection และห้ามใส่ข้อความลักษณะคำสั่งใน /llms.txt",
    "EU AI Act Article 50(4) มีผลบังคับตั้งแต่ 2 ส.ค. 2026 (ปรับสูงสุด €15M / 3% ยอดขาย): การเกลานิดหน่อยไม่ทำให้พ้นหน้าที่ติดป้าย AI ต้องมีการตรวจบรรณาธิการจริงโดยมนุษย์ที่มีหลักฐานตรวจสอบย้อนหลังได้",
  ],
  drillsTh: [
    "แยกเอกสารที่ปนกันออกเป็น 4 ช่องของ Diátaxis อย่างเคร่งครัด",
    "เขียนกฎ YAML ใน .vale.ini จับคำต้องห้าม/คำติดปาก AI และรันผ่าน GitHub Actions",
    "ตั้งค่า mmdc แปลงแผนภาพ Mermaid เป็น SVG ใน CI พร้อมตรวจ Contrast WCAG 2.2 AA",
    "ลองตรวจ Docs PR ที่ร่างด้วย AI ด้วยเช็กลิสต์ 4 ขั้นตอน",
  ],
  milestone: {
    id: "milestone-4a",
    code: "Milestone 4A",
    titleTh: "AI-Ready Technical Documentation Portal",
    deliverableTh:
      "พอร์ทัลเอกสาร (VitePress หรือ Starlight) แยก 4 ช่อง Diátaxis ชัดเจน มีแผนภาพ Mermaid คอมไพล์ใน CI, สร้าง /llms.txt v2 + .md Mirrors อัตโนมัติ, บังคับผ่าน Vale CI และแนบ 4-Pass PR Template",
    passRubricTh: "แยก Diátaxis ถูกต้อง, มี /llms.txt + .md Mirrors และผ่าน Vale CI",
    distinctionRubricTh: "มี Custom Vocabularies, สคริปต์ CI ตรวจแพ็กเกจกัน Slopsquatting, แผนภาพผ่าน WCAG 2.2 AA และมีขั้นตอน Sign-Off ตาม Art. 50(4)",
  },
  openGapsTh: [
    "Syntax ของ .vale.ini สำหรับ Tree-sitter Code Comment Linting และ Vale Views ต้องเปิดดูจาก docs.vale.sh โดยตรง",
    "JSON Schema ของ Post-Edit Hook ใน Claude Code / Codex CLI สำหรับเรียก Vale อัตโนมัติ",
    "ตัวบทฉบับเต็มของ EC Guidelines C(2026) 5054 final และบทความ Ekline 4-Pass Checklist ที่ติดข้อจำกัดการเข้าถึง",
    "ยังไม่มีแม่แบบ Markdown RFC กลางเพียงแบบเดียว (แนะนำยึดแนว Rust/React RFC) และขาด Benchmark อิสระเรื่องผลของ /llms.txt ต่อ Coding Agent",
  ],
  references: [
    { label: "Diátaxis Documentation Framework", url: "https://diataxis.fr/start-here/", groupTh: "Architecture" },
    { label: "MADR 4.0 Specification", url: "https://adr.github.io/madr/", groupTh: "Architecture" },
    { label: "Ahrefs — 97% of llms.txt Never Get Read", url: "https://ahrefs.com/blog/llmstxt-study/", groupTh: "Empirical Data" },
    { label: "CSA — llms.txt Supply-Chain Slopsquatting Risk", url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-llms-txt-trust-model-supply-chain-risk-202/", groupTh: "Security" },
    { label: "Vale Official Documentation", url: "https://docs.vale.sh/", groupTh: "Linting" },
    { label: "Notion Notetaker Release (Dec 2026)", url: "https://www.notion.com/releases/2026-12-01", groupTh: "Meetings" },
    { label: "EU AI Act Transparency Guidelines", url: "https://www.regulation-ai.eu/en/transparency-obligations/guidelines/", groupTh: "Compliance" },
  ],
};
