import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import {
  AI_SDK_MIGRATION,
  OWASP_AGENTIC_2026,
  OWASP_LLM_2026,
  STACK_LOCK_ITEMS,
} from "@/content/th/stack";

export const metadata: Metadata = {
  title: "Stack-Lock & OWASP 2026 · AI Learning Hub",
  description:
    "แหล่งอ้างอิงเวอร์ชัน SDK มาตรฐานกลาง ตารางย้าย AI SDK v6 เป็น v7 และแผนผัง OWASP LLM & Agentic Top 10 (2026)",
};

export default function StackLockPage() {
  return (
    <div className="space-y-12 py-2">
      <div>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-teal"
        >
          <ArrowLeft className="h-4 w-4" />
          กลับไปหน้าแผนการเรียน
        </Link>
      </div>

      {/* Header */}
      <header className="max-w-3xl">
        <p className="font-mono text-xs font-semibold tracking-wider text-teal uppercase">
          Single Source of Truth · ฉบับปรับปรุง 2026
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Stack-Lock &amp; มาตรฐานความปลอดภัย OWASP 2026
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          หน้านี้รวบรวมเวอร์ชัน SDK, มาตรฐาน Protocol และรหัสความเสี่ยง OWASP 2026
          ที่ถูกปรับจูนให้ตรงกันทุกโมดูล เพื่อป้องกันปัญหาเวอร์ชันตีกันระหว่างเรียน
          (ไฟล์ต้นฉบับภาษาอังกฤษเก็บไว้ที่{" "}
          <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-ink">
            resources/en/STACK-LOCK.md
          </code>
          )
        </p>
      </header>

      {/* Section 1: Core Stack Lock */}
      <section aria-labelledby="stack-heading">
        <div className="mb-5 flex items-center gap-2.5">
          <Layers className="h-5 w-5 text-teal" />
          <h2
            id="stack-heading"
            className="text-xl font-bold text-ink sm:text-2xl"
          >
            1. มาตรฐาน Stack หลักของหลักสูตร
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {STACK_LOCK_ITEMS.map((item) => (
            <article
              key={item.layerTh}
              className="rounded-xl border border-line bg-surface p-5"
            >
              <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                {item.layerTh}
              </p>
              <p className="mt-1.5 font-mono text-sm font-semibold text-teal">
                {item.standard}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {item.noteTh}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: Vercel AI SDK v6 -> v7 Migration Table */}
      <section aria-labelledby="sdk-heading">
        <div className="mb-5 flex items-center gap-2.5">
          <ArrowRight className="h-5 w-5 text-amber" />
          <h2
            id="sdk-heading"
            className="text-xl font-bold text-ink sm:text-2xl"
          >
            2. ตารางเทียบ Vercel AI SDK v6 → v7
          </h2>
        </div>

        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-subtle text-xs font-semibold tracking-wider text-muted uppercase">
                <th className="px-4 py-3.5">ความสามารถ</th>
                <th className="px-4 py-3.5">รูปแบบเดิม (v6)</th>
                <th className="px-4 py-3.5">มาตรฐานหลัก (v7)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {AI_SDK_MIGRATION.map((row) => (
                <tr key={row.featureTh}>
                  <td className="px-4 py-3.5 font-medium text-ink">
                    {row.featureTh}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-muted">
                    {row.v6}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-teal">
                    {row.v7}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: OWASP LLM Top 10 (2026) */}
      <section aria-labelledby="owasp-llm-heading">
        <div className="mb-5 flex items-center gap-2.5">
          <ShieldAlert className="h-5 w-5 text-terracotta" />
          <h2
            id="owasp-llm-heading"
            className="text-xl font-bold text-ink sm:text-2xl"
          >
            3. OWASP Top 10 for LLM Applications (ฉบับ 2026)
          </h2>
        </div>

        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-subtle text-xs font-semibold tracking-wider text-muted uppercase">
                <th className="px-4 py-3.5">รหัส</th>
                <th className="px-4 py-3.5">ชื่อความเสี่ยง</th>
                <th className="px-4 py-3.5">โมดูลที่เกี่ยวข้อง</th>
                <th className="px-4 py-3.5">สาระสำคัญและการป้องกัน</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {OWASP_LLM_2026.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3.5 font-mono text-xs font-bold text-terracotta">
                    {item.id}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-ink">
                    {item.name}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs whitespace-nowrap text-muted">
                    {item.module}
                  </td>
                  <td className="px-4 py-3.5 text-muted">{item.descTh}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 4: OWASP Agentic Top 10 (2026) */}
      <section aria-labelledby="owasp-asi-heading">
        <div className="mb-5 flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-teal" />
          <h2
            id="owasp-asi-heading"
            className="text-xl font-bold text-ink sm:text-2xl"
          >
            4. OWASP Top 10 for Agentic Applications (ASI01–ASI10)
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {OWASP_AGENTIC_2026.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-line bg-surface p-4"
            >
              <span className="font-mono text-xs font-bold text-teal">
                {item.id}
              </span>
              <p className="mt-1.5 text-sm font-medium text-ink">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Legal & Governance */}
      <section aria-labelledby="legal-heading">
        <div className="mb-5 flex items-center gap-2.5">
          <Scale className="h-5 w-5 text-amber" />
          <h2
            id="legal-heading"
            className="text-xl font-bold text-ink sm:text-2xl"
          >
            5. ข้อกำหนดกฎหมายและจริยธรรมที่ยึดร่วมกัน (M4 · M5 · M8)
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-line bg-surface p-5">
            <p className="font-mono text-xs font-semibold text-amber uppercase">
              EU AI Act · Article 50
            </p>
            <h3 className="mt-1 text-base font-bold text-ink">
              ความโปร่งใสของสื่อสังเคราะห์และ Content Credentials (C2PA)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              ผลบังคับใช้อย่างเป็นทางการวันที่ 2 สิงหาคม 2026 (อาจมีแนวโน้มผ่อนผัน/ขยายเวลาบางส่วนผ่านร่าง Digital Omnibus)
              กำหนดให้ภาพ เสียง วิดีโอ และ Deepfake ที่สร้างโดย AI ต้องติดลายน้ำที่เครื่องอ่านได้ เช่น C2PA v2.3
              และเปิดเผยสถานะเมื่อโต้ตอบกับผู้ใช้
            </p>
          </article>

          <article className="rounded-xl border border-line bg-surface p-5">
            <p className="font-mono text-xs font-semibold text-amber uppercase">
              US Copyright Office · Part 2 (2025)
            </p>
            <h3 className="mt-1 text-base font-bold text-ink">
              ลิขสิทธิ์งานที่สร้างร่วมกับ AI (Human Authorship)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              งานที่สร้างจาก Text Prompt เพียงอย่างเดียวไม่ได้รับความคุ้มครองลิขสิทธิ์
              ความคุ้มครองจะเกิดเฉพาะส่วนที่มนุษย์มีส่วนร่วมออกแบบ เรียบเรียง ตัดต่อ หรือสร้างสรรค์เพิ่มเติมอย่างชัดเจน
              (จึงต้องเก็บหลักฐาน Process Log ในงานเชิงพาณิชย์เสมอ)
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
