# AI Learning Hub — คู่มือและเว็บเรียน AI Engineering สำหรับนักพัฒนาเว็บ (Thai Edition)

เว็บแอปพลิเคชันเรียนรู้อินเทอร์แอ็กทีฟภาษาไทยสำหรับหลักสูตร **132 ชั่วโมง (150–170 ชั่วโมงรวมโปรเจกต์ Portfolio)** ออกแบบมาเพื่อ **Web Developers** (TypeScript, Node.js 22+, React/Next.js, PostgreSQL) โดยรวบรวมเนื้อหาตั้งแต่ **Context Engineering**, **PostgreSQL Hybrid RAG**, **Deterministic Agent Harnesses**, **Docs-as-Code**, **In-Browser DuckDB-Wasm & Zero-Trust Text-to-SQL**, **Bidirectional Design-to-Code**, **Stateless MCP (`2026-07-28`)** ไปจนถึง **Observable & Compliant Production Deployment**

---

## จุดเด่นของเว็บแอปนี้

- **สารบัญพร้อมไกด์ไลน์ว่าควรอ่านตรงไหน (Guided TOC):** มีทั้งไกด์เลือกเส้นทางตามเป้าหมาย (Web Dev / Full-Stack / Security / Fast-Track) บนหน้าแรก และสารบัญนำทางระดับบทเรียนในทุกโมดูล (Drawer บนมือถือ + Sticky Sidebar บนเดสก์ท็อป)
- **Mobile-First & Dark/Light Mode:** ออกแบบด้วยแนวทาง **Warm Editorial Engineering Field Guide** ผ่าน [DESIGN.md](DESIGN.md) และตรวจสอบคุณภาพดีไซน์ด้วย **Impeccable** (`impeccable detect`)
- **Interactive Learning Simulators:** มีเครื่องมือทดลองจริงฝังอยู่ในบทเรียน ได้แก่ `TokenCacheSimulator` (M1), `RrfVisualizer` (M3) และ `PassKCalculator` (M8)
- **Local Progress Tracking:** บันทึกความคืบหน้าทั้ง 45 บทเรียน และ 6 Portfolio Milestones อัตโนมัติในเบราว์เซอร์ (`localStorage`)
- **English Reference Archive:** เก็บเอกสารต้นฉบับภาษาอังกฤษที่ปรับจูนแล้วไว้ครบถ้วนใน `resources/en/`

---

## Quick Start

```bash
# 1. ติดตั้งแพ็กเกจ (รองรับ Bun หรือ Node.js 22+)
bun install

# 2. รันเซิร์ฟเวอร์พัฒนา (http://localhost:3000)
bun run dev

# 3. สร้าง Production Build
bun run build

# 4. ตรวจสอบคุณภาพดีไซน์ด้วย Impeccable
bunx impeccable detect src/
```

---

## โครงสร้างโปรเจกต์

```text
AI-Learning-Hub/
├── README.md                          # ภาพรวมและวิธีรันเว็บแอป
├── AGENTS.md                          # กฎการทำงานของ Personal AI Learning Tutor
├── DESIGN.md                          # ระบบดีไซน์ Warm Editorial (Light/Dark) สำหรับ Impeccable
├── public/images/                     # ภาพประกอบ Risograph / Architectural Blueprint (4 ภาพ)
├── src/
│   ├── app/                           # Next.js App Router (/, /modules/[slug], /stack, /progress)
│   ├── components/                    # Layout, Roadmap, Module View & 3 Interactive Widgets
│   ├── content/th/                    # เนื้อหาหลักสูตรภาษาไทยครบ 8 โมดูล + Roadmap + Stack-Lock
│   └── lib/                           # ลำดับโมดูล (curriculum.ts) และ Progress Store
└── resources/en/                      # เอกสารอ้างอิงภาษาอังกฤษต้นฉบับ
    ├── STACK-LOCK.md                  # มาตรฐานกลางเวอร์ชัน SDK & OWASP 2026
    ├── progress-tracker.md            # ตารางเช็กความคืบหน้าแบบ Markdown
    └── curriculum/                    # คู่มือภาษาอังกฤษ 00–08
```

---

## ลำดับการเรียนที่แนะนำ (3 Phases)

1. **Phase 1 — Core Foundations (48 ชม.):** Module 01 → Module 03 → Module 02
2. **Phase 2 — Applied Modular Tracks (42 ชม., สลับลำดับได้):** Module 04 · Module 06 · Module 05
3. **Phase 3 — Production Capstone (42 ชม.):** Module 07 → Module 08
