import type { LessonDeepDive } from "../types";

export const M04_LESSONS: Record<string, LessonDeepDive> = {
  "m04-l1": {
    whyItMattersTh:
      "เอกสารเทคนิคส่วนใหญ่ในทีมซอฟต์แวร์มักถูกเขียนปนกันมั่วระหว่างวิธีติดตั้ง ทฤษฎี และสเปก API ทำให้ทั้งคนและ AI Coding Agent อ่านแล้วสับสน Docs-as-Code คู่กับ Diátaxis และ MADR 4.0 ช่วยจัดระเบียบเอกสารให้ดูแลง่ายเหมือนโค้ด",
    sections: [
      {
        headingTh: "1. Diátaxis 4 Quadrants & ลำดับการให้ AI ช่วยร่างเอกสาร",
        bodyTh:
          "เฟรมเวิร์ก Diátaxis แยกเอกสารออกเป็น 4 ประเภทที่ไม่ควรปนกันในหน้าเดียว: Tutorials (สอนมือใหม่ทำตามจนจบ), How-To Guides (แก้โจทย์เฉพาะหน้า), Reference (ข้อเท็จจริง API/CLI ล้วนๆ) และ Explanation (อธิบายเหตุผลและสถาปัตยกรรม)",
        bulletsTh: [
          "ลำดับการร่างด้วย AI (Dependency-Ordered Drafting): ต้องเริ่มจาก Reference → Explanation → How-To → Tutorials เสมอ เพราะถ้ายังไม่นิ่งเรื่อง Reference AI จะแต่งขั้นตอนใน Tutorial ผิด",
          "MADR 4.0 (docs/decisions/NNNN-*.md): บันทึกการตัดสินใจทางสถาปัตยกรรม (ADR) ใน Git เพื่อเก็บเหตุผลว่า 'ทำไมถึงเลือกวิธีนี้' ไม่ใช่แค่ 'ระบบทำอะไรได้บ้าง'",
        ],
      },
      {
        headingTh: "2. ไดอะแกรม Mermaid ที่คอมไพล์ใน CI และผ่าน WCAG 2.2 AA",
        bodyTh:
          "ใช้แพ็กเกจ @mermaid-js/mermaid-cli (mmdc) แทน mermaid.cli ตัวเก่าที่เลิกพัฒนาแล้ว เพื่อคอมไพล์ไดอะแกรมเป็น SVG ใน CI พร้อมใส่ accTitle / accDescr และตรวจคอนทราสต์สีให้ผ่านมาตรฐานการเข้าถึง WCAG 2.2 AA",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่าง Mermaid Flowchart ที่ใส่คำอธิบาย Accessibility (WCAG 2.2 AA)",
      lang: "markdown",
      code: `\`\`\`mermaid
flowchart LR
  accTitle: โครงสร้าง Docs-as-Code CI Pipeline
  accDescr: แสดงลำดับจากไฟล์ Markdown เข้าสู่ตัวตรวจ Vale และคอมไพล์เป็นหน้าเว็บ HTML คู่กับ /llms.txt
  A["Markdown + MADR"] --> B["Vale CLI & mmdc"]
  B --> C["HTML Portal (Human)"]
  B --> D["/llms.txt + .md (AI Agents)"]
\`\`\``,
    },
    doListTh: [
      "แยกหน้าเอกสารให้ชัดเจนตาม 4 ช่องของ Diátaxis และร่างจาก Reference ก่อนเสมอ",
      "เก็บ ADR ด้วยรูปแบบ MADR 4.0 คู่กับโค้ดใน Git Repo",
    ],
    dontListTh: [
      "อย่าเขียนอธิบายทฤษฎียาวเหยียดแทรกอยู่ในหน้า Reference หรือ How-To Guide",
      "อย่าใช้ mermaid.cli ตัวเก่าที่เลิกดูแลแล้ว ให้ใช้ @mermaid-js/mermaid-cli (mmdc)",
    ],
    keyTakeawayTh:
      "เอกสารที่ดีต้องแยกบทบาทชัดตาม Diátaxis, บันทึกเหตุผลการตัดสินใจด้วย MADR 4.0 และคอมไพล์ตรวจไดอะแกรมใน CI อัตโนมัติ",
  },

  "m04-l2": {
    whyItMattersTh:
      "ปี 2026 เว็บเอกสารทางเทคนิคมีผู้อ่าน 2 กลุ่มพร้อมกันคือ 'มนุษย์' (อ่าน HTML สวยๆ) และ 'AI Coding Agents' (อ่าน Markdown สะอาดๆ) แต่ความเข้าใจผิดเรื่อง /llms.txt เพื่อทำ SEO กำลังแพร่ระบาดหนัก งานวิจัยล่าสุดพิสูจน์ความจริงไว้ชัดเจน",
    sections: [
      {
        headingTh: "1. ความจริงจากข้อมูลวิจัยเรื่อง /llms.txt (ไม่ช่วย SEO!)",
        bodyTh:
          "อย่าเสียเวลาทำ /llms.txt เพราะหวังดันอันดับ Google หรือ AI Search — ผลสำรวจขนาดใหญ่ในปี 2026 ยืนยันตรงกัน:",
        bulletsTh: [
          "Ahrefs (พ.ค. 2026, 137,210 โดเมน): 97% ของไฟล์ /llms.txt ไม่เคยถูกบอตขอโหลดเลยแม้แต่ครั้งเดียว",
          "SE Ranking (ต.ค. 2026, ~300,000 โดเมน): ค่าสหสัมพันธ์กับการถูกอ้างอิงใน AI Search เป็น 0% และ Google Search Central ยืนยันว่า AI Overviews ไม่ใช้ /llms.txt",
          "จุดประสงค์ที่แท้จริง: ทำ /llms.txt v2 (ฉบับ ส.ค. 2026) เป็นเพียง 'ดัชนีลิงก์ขนาดเล็ก' ที่ชี้ไปยังไฟล์ .md รายหน้า (Per-Page .md Mirrors) หรือ Docs MCP เพื่อให้นักพัฒนาและ Coding Agent ดึงไปใช้ใน RAG ได้สะอาดเท่านั้น",
        ],
      },
      {
        headingTh: "2. สถานะ Framework เอกสารปลายปี 2026 และความเสี่ยง Slopsquatting",
        bodyTh:
          "VitePress (vitepress-plugin-llms), Fumadocs v16.15.11 และ Mintlify รองรับดีมาก ส่วนปลั๊กอิน Docusaurus หยุดอัปเดตตั้งแต่ ก.ค. 2025 และ Zensical เข้ามาแทน MkDocs Material นอกจากนี้รายงาน Cloud Security Alliance (ส.ค.–ก.ย. 2026) พบว่า ~1.5% ของ /llms.txt อ้างชื่อแพ็กเกจที่ยังไม่ถูกจดทะเบียน ทำให้แฮกเกอร์จดชื่อดักโจมตี (Slopsquatting / OWASP LLM04) เวลา Agent อ่านเอกสารแล้วสั่งติดตั้งอัตโนมัติ",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างโครงสร้าง /llms.txt v2 แบบ Link-Only Index (ไม่ยัดเนื้อหาทั้งหมดในไฟล์เดียว)",
      lang: "markdown",
      code: `# AI Learning Hub Docs

> คู่มือสถาปัตยกรรม AI Engineering สำหรับนักพัฒนาเว็บ (TypeScript, Next.js, PostgreSQL)

## Core References
- [Stack-Lock & OWASP 2026](/stack.md): เวอร์ชัน SDK มาตรฐานกลางและตารางย้าย AI SDK v7
- [PostgreSQL Hybrid RAG](/modules/03-ai-research-knowledge.md): SQL DDL, halfvec HNSW และ FORCE RLS
- [Stateless MCP 2026-07-28](/modules/07-ai-app-building.md): Streamable HTTP และ SEP-2567 handles`,
    },
    doListTh: [
      "ทำ /llms.txt เป็นดัชนีลิงก์ขนาดเล็กชี้ไปที่ไฟล์ .md รายหน้า แทนการสร้าง /llms-full.txt ก้อนยักษ์ที่ทำให้เกิด Context Rot",
      "เพิ่มสคริปต์ CI ตรวจว่าชื่อแพ็กเกจ npm/PyPI ที่อ้างในเอกสารมีอยู่จริง ป้องกัน Slopsquatting (OWASP LLM04)",
    ],
    dontListTh: [
      "อย่าทำ /llms.txt โดยหวังผลด้าน SEO หรือ Google AI Overviews",
      "อย่าปล่อยให้คอมเมนต์ HTML แปลกปลอมหลุดเข้าไฟล์ .md ที่ Agent จะอ่าน (เสี่ยง Prompt Injection)",
    ],
    keyTakeawayTh:
      "สร้าง Dual-Audience Docs ด้วย /llms.txt v2 แบบสารบัญลิงก์ + .md รายหน้าเพื่อ Coding Agent โดยตรง พร้อมตรวจชื่อแพ็กเกจใน CI กัน Slopsquatting",
  },

  "m04-l3": {
    whyItMattersTh:
      "การขอให้ LLM ช่วย 'ตรวจภาษาให้ดูเป็นมืออาชีพ' มักให้ผลไม่สม่ำเสมอและอาจเผลอเปลี่ยนศัพท์เทคนิคจนความหมายเพี้ยน Vale CLI คือ Linter ภาษาเขียนแบบ Deterministic ที่รันออฟไลน์ได้เร็วระดับมิลลิวินาทีและคุมมาตรฐานคำศัพท์ทั้งทีมได้ใน CI",
    sections: [
      {
        headingTh: "1. โครงสร้างการทำงานของ Vale CLI",
        bodyTh:
          "Vale เป็นไบนารีภาษา Go แบบออฟไลน์ 100% (ไม่มี Telemetry) ใช้ไฟล์ .vale.ini ร่วมกับคำสั่ง vale sync เพื่อดึงชุดกฎมาตรฐานอย่าง Google, Microsoft, RedHat และ vale-ai-tells (จับคำฟุ่มเฟือยสไตล์ AI) รวมถึง Vocabularies (accept.txt / reject.txt) เพื่อแยกคำศัพท์เฉพาะของบริษัทออกจากคำที่ห้ามใช้",
        bulletsTh: [
          "ชนิดของกฎหลัก: existence (ห้ามใช้คำนี้), substitution (แนะนำคำแทน), occurrence (จำกัดจำนวนครั้ง), repetition (จับคำซ้ำ) และ consistency (สะกดให้ตรงกันทั้งไฟล์)",
          "จุดเชื่อมต่อ: ทำงานได้ทั้งใน IDE ผ่าน LSP, ใน GitHub Actions ผ่าน vale-action และใน Post-Edit Hook ของ Coding Agent",
        ],
      },
      {
        headingTh: "2. กับดัก Exit Code ใน CI ที่ทีมพลาดบ่อยที่สุด",
        bodyTh:
          "ค่า MinAlertLevel ใน .vale.ini ควบคุมเฉพาะ 'ระดับที่แสดงผลบนหน้าจอ' เท่านั้น! แต่ใน CI/CD Vale จะคืน Exit Code 1 เพื่อบล็อกการ Merge เฉพาะเมื่อมีระดับ error เท่านั้น (suggestion และ warning จะปล่อยผ่านหมด) และจำไว้ว่า Vale คือ Style/Terminology Linter ไม่ใช่ตัวแก้ไวยากรณ์อัตโนมัติ",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างไฟล์ .vale.ini ที่คุมศัพท์เทคนิคและจับคำสไตล์ AI ใน CI",
      lang: "ini",
      code: `StylesPath = .github/styles
MinAlertLevel = suggestion
Packages = Google, Readability

[*.md]
BasedOnStyles = Vale, Google
Vocab = EngineeringTerms
# ยกระดับกฎสำคัญเป็น error เพื่อให้ CI บล็อก PR เมื่อใช้ SDK ที่หมดอายุแล้ว
EngineeringTerms.DeprecatedSDK = error`,
    },
    doListTh: [
      "ตั้งระดับกฎสำคัญ (เช่น ชื่อ SDK เก่าที่ห้ามใช้) เป็น error เพื่อให้ vale-action บล็อก PR ใน CI ได้จริง",
      "แยก accept.txt / reject.txt สำหรับคำศัพท์เฉพาะของระบบเพื่อลด False Positive",
    ],
    dontListTh: [
      "อย่าเข้าใจผิดว่าการตั้ง MinAlertLevel = warning จะทำให้ CI ล้มเหลวเมื่อเจอ warning",
      "อย่าใช้ LLM ตัวใหญ่มาไล่แก้คำศัพท์ซ้ำซากในงานที่ Vale ตรวจจับได้แบบ 100% ใน 0.2 วินาที",
    ],
    keyTakeawayTh:
      "Vale CLI บังคับมาตรฐานศัพท์เทคนิคและกำจัดสำนวน AI Slop ได้แบบ Deterministic ใน CI — แค่ต้องตั้งกฎสำคัญเป็นระดับ error",
  },

  "m04-l4": {
    whyItMattersTh:
      "งานสื่อสารของวิศวกรอย่างการเขียน Release Notes จาก Git Diff และการสรุปประชุมสถาปัตยกรรมกินเวลาสูงมาก การวาง Pipeline สังเคราะห์ข้อมูลที่ปลอดภัยช่วยเปลี่ยนประชุมและโค้ดเป็นเอกสารทีมที่ใช้งานได้ทันทีโดยไม่ละเมิดความเป็นส่วนตัว",
    sections: [
      {
        headingTh: "1. Git Diff-to-Changelog & การสรุปประชุมวิศวกรรมปี 2026",
        bodyTh:
          "การสร้าง Changelog ที่เชื่อถือได้ควรส่ง Git Commit/Diff เข้า Structured Output Pipeline (Zod) เพื่อแยกหมวด Breaking Changes, Features และ Fixes อัตโนมัติ ส่วนงานประชุมมี 2 แนวทางหลักที่ต่างกัน:",
        bulletsTh: [
          "Notion Notetaker (v4.7.0+ ตั้งแต่ 1 ธ.ค. 2026): อัดเสียงระบบบนเครื่องได้โดยไม่ต้องส่งบอตเข้าห้องประชุม แยกชื่อผู้พูดใน Zoom/Meet ได้ จำกัด 10 ชม./วัน และไม่มีโหมดออฟไลน์ (แพ็กเกจ Business $20/เดือน)",
          "Gemini in Meet (อัปเดต 2 ธ.ค. 2026): แสดงป้าย Active Capture ชัดเจนและส่งออกเป็นไฟล์ Google Docs แยกตามแต่ละครั้ง (หากต้องการค้นข้ามประชุมต้องนำเข้าไปรวมใน Gemini Notebook)",
        ],
      },
      {
        headingTh: "2. กฎหมายความยินยอมและการล้างความลับ (Secret Scrubbing)",
        bodyTh:
          "การแจ้งเตือนจากบอตอัตโนมัติในห้องประชุมไม่ได้ถือเป็นความยินยอมทางกฎหมายในเขตอำนาจที่ต้องได้รับ All-Party Consent ต้องขอความยินยอมด้วยวาจาเสมอ และต้องลบ API Key, รหัสผ่าน หรือชื่อลูกค้าลับออกจาก Transcript ก่อนส่งเข้าคลัง MCP กลางของทีม",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่างสคริปต์สกัด Changelog จาก Git Diff ด้วยโครงสร้างที่บังคับหมวดหมู่",
      lang: "typescript",
      code: `import { z } from "zod";

export const ReleaseNotesSchema = z.object({
  version: z.string(),
  breakingChanges: z.array(z.string()),
  features: z.array(z.string()),
  bugFixes: z.array(z.string()),
  requiresMigration: z.boolean(),
});

// ล้าง Token/Secret เบื้องต้นก่อนส่ง Transcript หรือ Diff เข้า LLM
export function scrubSecrets(rawText: string): string {
  return rawText.replace(/(sk-[a-zA-Z0-9]{20,}|ghp_[a-zA-Z0-9]{20,})/g, "[REDACTED_SECRET]");
}`,
    },
    doListTh: [
      "ขอความยินยอมด้วยวาจาทุกครั้งก่อนบันทึกประชุม และรัน Secret Scrubbing ก่อนเก็บ Transcript",
      "ใช้ Structured Output แยก Breaking Changes ออกมาจาก Commit ทั่วไปอย่างชัดเจน",
    ],
    dontListTh: [
      "อย่าอัปโหลด Transcript ดิบที่มี Token, IP ภายใน หรือข้อมูลลูกค้าเข้า Shared Workspace โดยไม่กรอง",
      "อย่าคิดว่าข้อความแจ้งเตือนจาก Bot ใน Zoom/Meet เพียงพอต่อกฎหมายบันทึกเสียงในทุกประเทศ",
    ],
    keyTakeawayTh:
      "เปลี่ยน Git Diff และบันทึกประชุมเป็นเอกสารทีมได้เร็วขึ้นหลายเท่า ตราบใดที่คุมความยินยอมทางกฎหมายและล้าง Secret ก่อนนำเข้า AI เสมอ",
  },

  "m04-l5": {
    whyItMattersTh:
      "ปลั๊กอินสร้างเอกสารอัตโนมัติไม่สามารถตรวจได้ว่า CLI Flag ที่ AI เขียนมานั้นถูกยกเลิกไปแล้วหรือยัง และภายใต้ EU AI Act มาตรา 50(4) การให้ AI ร่างเอกสารสาธารณะโดยไม่มีกระบวนการตรวจรับผิดชอบของมนุษย์จริงมีความเสี่ยงทางกฎหมายโดยตรง",
    sections: [
      {
        headingTh: "1. 4-Pass AI Docs Verification Playbook",
        bodyTh:
          "ทุก Pull Request เอกสารที่ร่างโดย AI ควรผ่านการตรวจ 4 รอบก่อน Merge เสมอ:",
        bulletsTh: [
          "Pass 1 — Grounding Check: ตรวจว่าทุกข้อเท็จจริงมีที่มาจากซอร์สโค้ดหรือเอกสารต้นทางจริง ไม่ได้แต่งขึ้นเอง",
          "Pass 2 — CLI Flag & Version Drift Sweep: เช็กชื่อ Flag, เวอร์ชัน SDK และ Endpoint ล่าสุดเทียบกับโค้ดจริงใน Repo",
          "Pass 3 — Snippet Compilation & 4-Criterion Evidence Audit: คอมไพล์/รันโค้ดตัวอย่างจริง พร้อมตรวจลิงก์อ้างอิงตาม 4 เกณฑ์ (Validity, Entailment, Completeness, Placement)",
          "Pass 4 — Human Editorial Sign-Off: วิศวกรมนุษย์ลงนามรับผิดชอบเนื้อหาอย่างเป็นทางการบน PR",
        ],
      },
      {
        headingTh: "2. EU AI Act Article 50(4) และข้อยกเว้น Editorial Control",
        bodyTh:
          "EU AI Act มาตรา 50 มีผลบังคับใช้ตั้งแต่ 2 ส.ค. 2026 (ช่วงผ่อนผันสำหรับสื่อเดิมสิ้นสุด 2 ธ.ค. 2026; โทษปรับมาตรา 99 สูงสุด 15 ล้านยูโร หรือ 3% ของรายได้ทั่วโลก) สำหรับข้อความที่เผยแพร่เพื่อสาธารณะ การแค่ 'เกลาคำเล็กน้อย' จากร่างของ AI ไม่เพียงพอที่จะยกเว้นการติดป้าย AI — จะได้รับข้อยกเว้นเฉพาะเมื่อมีหลักฐานการตรวจทานโดยมนุษย์และการรับผิดชอบเชิงบรรณาธิการอย่างชัดเจนเท่านั้น",
      },
    ],
    codeExample: {
      titleTh: "ตัวอย่าง PR Checklist Template สำหรับ Docs PR ที่ผ่าน 4-Pass และ Art. 50(4)",
      lang: "markdown",
      code: `## AI-Assisted Documentation Audit Checklist
- [ ] **Pass 1 (Grounding):** ข้อเท็จจริงทั้งหมดอ้างอิงจากโค้ดหรือสเปกใน Repo จริง
- [ ] **Pass 2 (Drift Sweep):** ตรวจสอบชื่อ CLI Flag, API Route และเวอร์ชันแพ็กเกจล่าสุดแล้ว
- [ ] **Pass 3 (Snippets & Links):** โค้ดตัวอย่างคอมไพล์/รันผ่าน และลิงก์อ้างอิงเปิดได้ตรงบริบท
- [ ] **Pass 4 (Editorial Sign-Off):** ผู้ตรวจมนุษย์รับรองความถูกต้องและความรับผิดชอบเชิงบรรณาธิการ (EU AI Act Art. 50(4))`,
    },
    doListTh: [
      "บังคับใช้ 4-Pass Verification Template กับทุก Docs PR ที่ใช้ AI ช่วยร่าง",
      "รันทดสอบ Code Snippet ในเอกสารจริงก่อนกด Approve PR เสมอ",
    ],
    dontListTh: [
      "อย่าเชื่อว่า Build Plugin จะตรวจจับ CLI Flag หรือ API Version ที่ล้าสมัยให้ได้",
      "อย่าเข้าใจว่าแค่แก้คำ 2–3 คำในข้อความที่ AI เขียนจะนับเป็น Editorial Control ตามกฎหมาย EU",
    ],
    keyTakeawayTh:
      "AI ร่างเอกสารได้เร็ว แต่มนุษย์ต้องคุมความถูกต้องด้วย 4-Pass Audit และลงนามรับผิดชอบอย่างเป็นระบบทั้งเพื่อคุณภาพและกฎหมาย EU AI Act",
  },
};
