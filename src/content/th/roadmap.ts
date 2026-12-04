import type { EvaluationGate, RoleGuide } from "./types";

export const PROGRAM_STATS = {
  totalHours: 132,
  totalHoursWithProjects: "150–170",
  totalModules: 8,
  totalLessons: 45,
  totalMilestones: 6,
  labRatio: "60%",
};

export const PHASES_TH = [
  {
    phase: 1 as const,
    labelTh: "เฟส 1 · ปูรากฐานวิศวกรรม AI (เรียนตามลำดับ)",
    shortTh: "Core Foundations",
    hours: 48,
    image: "/images/phase-1-foundations.jpg",
    accent: "teal" as const,
    whyTh:
      "จงใจเรียงลำดับเป็น M1 → M3 → M2 เพื่อให้คุณเข้าใจกลไก Token, Structured Outputs และระบบค้นคืนข้อมูลที่ตรวจสอบได้ (PostgreSQL Hybrid RAG) ก่อนไปสร้าง Agent Workflow ป้องกันไม่ให้ Agent วางแผนบนข้อมูลหลอน (Hallucination)",
    moduleSlugs: ["01-ai-fundamentals", "03-ai-research-knowledge", "02-ai-planning-workflow"],
  },
  {
    phase: 2 as const,
    labelTh: "เฟส 2 · แทร็กประยุกต์เฉพาะทาง (เลือกลำดับได้อิสระ)",
    shortTh: "Applied Modular Tracks",
    hours: 42,
    image: "/images/phase-2-applied.jpg",
    accent: "amber" as const,
    whyTh:
      "ทั้ง 3 โมดูล (M4 เอกสาร, M6 ข้อมูล/SQL, M5 ดีไซน์/สื่อ) พึ่งพาเฉพาะเฟส 1 และไม่ขึ้นต่อกัน คุณสามารถเลือกเรียนแทร็กที่ตรงกับสายงานของคุณก่อนได้ทันที",
    moduleSlugs: ["04-ai-writing-communication", "06-ai-data-analysis", "05-ai-content-creation"],
  },
  {
    phase: 3 as const,
    labelTh: "เฟส 3 · โปรเจกต์ใหญ่ครบวงจรและขึ้น Production",
    shortTh: "Full-Stack Capstone (Build → Ship)",
    hours: 42,
    image: "/images/phase-3-capstone.jpg",
    accent: "terracotta" as const,
    whyTh:
      "แยกการสร้างแอปจริง (M7: Build) ออกจากระบบทดสอบความปลอดภัย, AI Gateway, Observability และกฎหมาย EU AI Act (M8: Ship) ให้สอดคล้องกับวงจรซอฟต์แวร์จริงในทีมวิศวกรรม",
    moduleSlugs: ["07-ai-app-building", "08-ai-app-deployment"],
  },
];

export const ROLE_READING_GUIDES: RoleGuide[] = [
  {
    id: "fullstack",
    roleTh: "Full-Stack Web Developer (เส้นทางมาตรฐาน)",
    badgeTh: "แนะนำสำหรับทุกคน",
    descriptionTh:
      "เริ่มจากกลไก LLM และ Hybrid RAG ในเฟส 1 จากนั้นเก็บแทร็กประยุกต์ แล้วรวมทุกอย่างเป็นแอป Next.js + Stateless MCP ในเฟส 3",
    recommendedPath: ["M1", "M3", "M2", "M6", "M4", "M5", "M7", "M8"],
    firstModuleSlug: "01-ai-fundamentals",
  },
  {
    id: "frontend",
    roleTh: "Frontend & Design Engineer",
    badgeTh: "เน้น UI / Figma MCP",
    descriptionTh:
      "หลังจบเฟส 1 ให้กระโดดไป M5 (Figma Remote MCP, DESIGN.md, Visual QA) ก่อน เพื่อนำ Design System ไปใช้สร้าง Generative UI ใน M7",
    recommendedPath: ["M1", "M3", "M2", "M5", "M4", "M6", "M7", "M8"],
    firstModuleSlug: "05-ai-content-creation",
  },
  {
    id: "backend",
    roleTh: "Backend & Data Engineer",
    badgeTh: "เน้น SQL / RAG / Security",
    descriptionTh:
      "โฟกัส PostgreSQL pgvector (M3), Zero-Trust Text-to-SQL & DuckDB-Wasm (M6) และต่อยอดสู่ Stateless MCP + OWASP Red Teaming (M7–M8)",
    recommendedPath: ["M1", "M3", "M2", "M6", "M7", "M8"],
    firstModuleSlug: "03-ai-research-knowledge",
  },
];

export const EVALUATION_GATES: EvaluationGate[] = [
  {
    id: "gate-1",
    gateTh: "Gate 1 · ความแม่นยำของ Schema และระบบค้นคืน (M1 + M3)",
    modulesTh: "Module 01 & Module 03",
    passCriteriaTh:
      "Output 100% ผ่าน Zod Schema (ห้ามใช้ Regex แกะ JSON), Cache Hit >80%, ตอบคำถามพร้อมรหัสอ้างอิงและปฏิเสธเมื่ออยู่นอกคลังข้อมูล",
    distinctionCriteriaTh:
      "ใช้ Discriminated Unions, รักษา Thought Signatures แบบ Stateless และยืนยัน HNSW Index Scan ผ่าน EXPLAIN ANALYZE ภายใต้ตัวกรองได้จริง",
  },
  {
    id: "gate-2",
    gateTh: "Gate 2 · การคุม Agent ด้วย Harness (M2)",
    modulesTh: "Module 02",
    passCriteriaTh:
      "AGENTS.md สั้นกว่า 200 บรรทัด, SKILL.md ผ่านการตรวจ skills-ref และทุกคำสั่งที่แก้ข้อมูลภายนอกต้องหยุดรอคนอนุมัติ (HITL)",
    distinctionCriteriaTh:
      "จูนคำอธิบาย Skill บนชุดทดสอบ 60/40 จนได้ Precision/Recall >90% และรัน Harness ใน Docker แยกอิสระ",
  },
  {
    id: "gate-3",
    gateTh: "Gate 3 · ธรรมาภิบาลเฉพาะทาง (M4 + M5 + M6)",
    modulesTh: "Modules 04, 05 & 06",
    passCriteriaTh:
      "Vale CI ผ่าน, SQL AST Parser บล็อก DDL/DML ได้ 100%, ตรวจการคงอยู่ของ C2PA Manifest และแยก Diátaxis ชัดเจน",
    distinctionCriteriaTh:
      "DuckDB-Wasm รันใน Web Worker พร้อม OPFS, ไม่มี Design Token แบบ Hardcode และแสดงป้ายแจ้งเตือน EU AI Act Art. 50 ถูกต้อง",
  },
  {
    id: "gate-4",
    gateTh: "Gate 4 · สถาปัตยกรรม Full-Stack & MCP (M7)",
    modulesTh: "Module 07",
    passCriteriaTh:
      "SSE Streaming แยก UIMessage ออกจาก ModelMessage, รองรับ Stateless MCP 2026-07-28 และแยก Secret ไว้ฝั่ง Server 100%",
    distinctionCriteriaTh:
      "สเกล Stateless MCP หลายโหนดหลัง Load Balancer ได้, ใช้ RFC 9207/CIMD OAuth และเชื่อม M3/M5/M6 ครบใน Workspace เดียว",
  },
  {
    id: "gate-5",
    gateTh: "Gate 5 · ระบบ Production, Evals และกฎหมาย (M8)",
    modulesTh: "Module 08",
    passCriteriaTh:
      "Promptfoo CI ผ่าน ≥25 เคส, OWASP BOLA/RBAC Red Team ผ่าน 0% bypass และตั้งค่า AI Gateway Failover + Spend Cap",
    distinctionCriteriaTh:
      "OpenTelemetry GenAI ส่ง Trace เข้า Langfuse ครบ, ตรวจ Schema ด้วย weaver และเปิดใช้งานป้าย EU AI Act Art. 50 ตั้งแต่ครั้งแรกที่ผู้ใช้โต้ตอบ",
  },
];
