"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  Compass,
  ExternalLink,
  HelpCircle,
  ListTree,
  Shield,
  Trophy,
} from "lucide-react";
import type { ModuleContent } from "@/content/th/types";
import { useProgress } from "@/lib/progress-store";
import { TokenCacheSimulator } from "@/components/widgets/TokenCacheSimulator";
import { RrfVisualizer } from "@/components/widgets/RrfVisualizer";
import { PassKCalculator } from "@/components/widgets/PassKCalculator";

interface Props {
  mod: ModuleContent;
  prev: ModuleContent | null;
  next: ModuleContent | null;
}

export function ModuleViewClient({ mod, prev, next }: Props) {
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const { hydrated, completedLessons, completedMilestones, toggleLesson, toggleMilestone } =
    useProgress();

  const doneInModule = hydrated
    ? mod.lessons.filter((l) => completedLessons.includes(l.id)).length
    : 0;
  const milestoneDone = hydrated && completedMilestones.includes(mod.milestone.id);

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted">
        <Link href="/" className="hover:text-teal hover:underline">
          แผนการเรียนหลัก
        </Link>
        <span>/</span>
        <span>{mod.phaseLabelTh}</span>
        <span>/</span>
        <span className="font-semibold text-ink">{mod.code}</span>
      </nav>

      {/* Mobile-First Collapsible Guided TOC Drawer */}
      <div className="sticky top-16 z-30 rounded-2xl border border-line bg-surface/95 px-4 py-2.5 shadow-xs backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTocOpen((v) => !v)}
          aria-expanded={mobileTocOpen}
          className="flex min-h-11 w-full items-center justify-between text-left text-sm font-semibold text-ink"
        >
          <span className="flex items-center gap-2">
            <ListTree className="h-4 w-4 text-teal" />
            สารบัญ & ไกด์ไลน์การอ่าน ({mod.tocGuide.length} หัวข้อ)
          </span>
          <ChevronDown
            className={`h-4 w-4 text-muted transition-transform ${mobileTocOpen ? "rotate-180" : ""}`}
          />
        </button>
        {mobileTocOpen && (
          <ul className="mt-2 max-h-72 space-y-1.5 overflow-y-auto border-t border-line pt-2.5">
            {mod.tocGuide.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMobileTocOpen(false)}
                  className="block rounded-lg px-2.5 py-2 hover:bg-subtle"
                >
                  <span className="block text-xs font-semibold text-ink">{item.titleTh}</span>
                  <span className="block text-xs text-muted">{item.guideTh}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Hero Banner for Module */}
      <header className="overflow-hidden rounded-3xl border border-line bg-surface shadow-sm">
        <div className="grid items-center gap-6 p-5 sm:p-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-teal/30 bg-teal-soft px-3 py-1 font-mono text-xs font-bold text-teal">
                ลำดับที่ {mod.sequencePosition}/8 · {mod.code}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-subtle px-2.5 py-1 font-mono text-xs text-muted">
                <Clock className="h-3.5 w-3.5" />
                {mod.hours} ชม. (อ่านสรุป ~{mod.estimatedReadMin} นาที)
              </span>
              <span className="rounded-full bg-subtle px-2.5 py-1 font-mono text-xs text-ink">
                เรียนจบ {doneInModule}/{mod.lessons.length} บท
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-extrabold leading-snug tracking-tight text-ink sm:text-3xl">
                {mod.titleTh}
              </h1>
              <p className="mt-1 font-mono text-xs text-muted">{mod.titleEn}</p>
            </div>

            <p className="max-w-prose text-sm leading-relaxed text-muted sm:text-base">{mod.subtitleTh}</p>

            <div className="flex flex-wrap gap-1.5">
              {mod.stackTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line lg:col-span-4">
            <Image
              src={mod.heroImage}
              alt={mod.titleTh}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </div>
        </div>
      </header>

      {/* Main 2-Column Editorial Grid: Content + Sticky Guided TOC Rail */}
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <article className="min-w-0 space-y-10 lg:col-span-8">
          {/* Guided Reading Card */}
          <section className="rounded-2xl border border-amber/35 bg-amber-soft/30 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-amber">
              <Compass className="h-5 w-5" />
              <h2 className="text-base font-bold">ไกด์ไลน์การอ่านบทนี้ (Reading Guide)</h2>
            </div>
            <p className="mt-2 max-w-prose text-sm text-ink">{mod.readingGuide.whoShouldReadTh}</p>
            <ul className="mt-3 space-y-1.5 text-sm text-ink">
              {mod.readingGuide.focusPointsTh.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-amber/25 pt-3 text-xs text-muted">
              <strong className="text-ink">ข้ามตรงไหนได้บ้าง:</strong> {mod.readingGuide.skippableTh}
            </p>
          </section>

          {/* 1. Scope & Prerequisites */}
          <section id="scope" className="space-y-4">
            <h2 className="text-xl font-bold text-ink">1. ขอบเขตบทเรียนและพื้นฐานที่ต้องมี</h2>
            <div className="rounded-xl border border-line bg-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                พื้นฐานที่ต้องเตรียมก่อนเรียน (Prerequisites)
              </p>
              <ul className="mt-2 space-y-1 text-sm text-ink">
                {mod.prerequisitesTh.map((p) => (
                  <li key={p}>• {p}</li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-teal/30 bg-surface p-4">
                <h3 className="text-sm font-bold text-teal">สิ่งที่อยู่ในขอบเขตบทนี้ (In Scope)</h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-ink">
                  {mod.inScopeTh.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-line bg-subtle/50 p-4">
                <h3 className="text-sm font-bold text-muted">สิ่งที่แยกไปสอนบทอื่น (Deferred)</h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
                  {mod.deferredTh.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 2. Interactive Lessons Breakdown */}
          <section id="lessons" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-ink">
                2. โครงสร้างบทเรียนย่อย ({mod.lessons.length} บท · {mod.hours} ชม.)
              </h2>
              <span className="text-xs text-muted">กดติ๊กเมื่อเรียนจบแต่ละบท</span>
            </div>

            <div className="space-y-3">
              {mod.lessons.map((lesson) => {
                const checked = hydrated && completedLessons.includes(lesson.id);
                const lessonSlug = lesson.code.replaceAll(".", "-");
                const lessonHref = `/modules/${mod.slug}/${lessonSlug}`;
                return (
                  <div
                    key={lesson.id}
                    className={`rounded-2xl border p-4 transition-colors sm:p-5 ${
                      checked
                        ? "border-teal/40 bg-teal-soft/20"
                        : "border-line bg-surface hover:border-teal/50"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => toggleLesson(lesson.id)}
                        aria-label={`ทำเครื่องหมายเรียนจบ ${lesson.titleTh}`}
                        className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-teal hover:bg-subtle"
                      >
                        {checked ? (
                          <CheckCircle2 className="h-5 w-5 text-teal" />
                        ) : (
                          <Circle className="h-5 w-5 text-muted" />
                        )}
                      </button>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Link
                            href={lessonHref}
                            className="text-base font-bold text-ink transition-colors hover:text-teal"
                          >
                            <span className="mr-2 font-mono text-xs text-teal">
                              บท {lesson.code}
                            </span>
                            {lesson.titleTh}
                          </Link>
                          <span className="font-mono text-xs text-muted">
                            {lesson.hours} ชม.
                          </span>
                        </div>
                        <p className="mt-1.5 max-w-prose text-sm text-muted">{lesson.summaryTh}</p>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {lesson.keyConcepts.map((kc) => (
                              <span
                                key={kc}
                                className="rounded-md border border-line bg-canvas px-2.5 py-1 text-xs text-ink"
                              >
                                {kc}
                              </span>
                            ))}
                          </div>
                          <Link
                            href={lessonHref}
                            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-teal-soft px-3.5 py-2 text-xs font-semibold text-teal transition-colors hover:bg-teal hover:text-white dark:hover:text-[#0E1113]"
                          >
                            อ่านเนื้อหาเต็ม
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Embedded Interactive Learning Widget (M1, M3, M8) */}
          {mod.widget === "token-cache" && <TokenCacheSimulator />}
          {mod.widget === "rrf" && <RrfVisualizer />}
          {mod.widget === "pass-k" && <PassKCalculator />}

          {/* 3. Architecture, Code & Production Traps */}
          <section id="architecture" className="space-y-5">
            <h2 className="text-xl font-bold text-ink">3. สถาปัตยกรรมและกับดักสำคัญในงานจริง</h2>

            <div className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="border-b border-line bg-subtle/60 px-4 py-2.5">
                <p className="text-xs font-semibold text-teal">{mod.architectureTitleTh}</p>
              </div>
              <div className="overflow-x-auto p-4">
                <pre className="font-mono text-xs leading-relaxed text-ink">
                  {mod.architectureFlow}
                </pre>
              </div>
            </div>

            {mod.codeBlocks?.map((cb) => (
              <div
                key={cb.titleTh}
                className="overflow-hidden rounded-2xl border border-line bg-surface"
              >
                <div className="flex items-center justify-between gap-2 border-b border-line bg-subtle/60 px-4 py-2.5">
                  <p className="text-xs font-bold text-ink">{cb.titleTh}</p>
                  <span className="rounded bg-surface px-2 py-0.5 font-mono text-xs uppercase text-muted">
                    {cb.lang}
                  </span>
                </div>
                <div className="overflow-x-auto p-4">
                  <pre className="font-mono text-xs leading-relaxed text-ink">{cb.code}</pre>
                </div>
              </div>
            ))}

            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-base font-bold text-terracotta">
                <AlertTriangle className="h-4 w-4" />
                กับดักที่วิศวกรพลาดบ่อย (Production Traps)
              </h3>
              <div className="grid gap-3">
                {mod.traps.map((trap) => (
                  <div
                    key={trap.titleTh}
                    className="rounded-xl border border-terracotta/30 bg-terracotta-soft/20 p-4"
                  >
                    <p className="text-sm font-bold text-ink">{trap.titleTh}</p>
                    <p className="mt-1 max-w-prose text-xs leading-relaxed text-muted sm:text-sm">
                      {trap.detailTh}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Comparison Table */}
          <section id="comparison" className="space-y-3">
            <h2 className="text-xl font-bold text-ink">4. {mod.comparison.titleTh}</h2>
            <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-line bg-subtle/70 text-ink">
                    {mod.comparison.headers.map((h) => (
                      <th key={h} className="px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {mod.comparison.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-subtle/30">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 align-top ${
                            cIdx === 0 ? "font-semibold text-ink" : "text-muted"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. Security, Governance & Dated Caveats */}
          <section id="security" className="space-y-3">
            <h2 className="flex items-center gap-2 text-xl font-bold text-ink">
              <Shield className="h-5 w-5 text-teal" />
              5. ความปลอดภัย กฎหมาย และข้อควรระวังปลายปี 2026
            </h2>
            <ul className="space-y-2.5 rounded-2xl border border-line bg-surface p-5 text-sm text-ink">
              {mod.securityAndCaveatsTh.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 6. Practical Drills & Portfolio Milestone */}
          <section id="project" className="space-y-4">
            <h2 className="flex items-center gap-2 text-xl font-bold text-ink">
              <Trophy className="h-5 w-5 text-amber" />
              6. แบบฝึกหัดภาคปฏิบัติ & Portfolio Mini-Project
            </h2>

            <div className="rounded-2xl border border-line bg-surface p-5">
              <h3 className="text-sm font-bold text-ink">แบบฝึกหัดย่อย (Practical Drills)</h3>
              <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-sm text-muted">
                {mod.drillsTh.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ol>
            </div>

            <div
              className={`rounded-2xl border p-5 transition-colors ${
                milestoneDone
                  ? "border-teal/40 bg-teal-soft/20"
                  : "border-amber/40 bg-surface"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-bold uppercase text-amber">
                    {mod.milestone.code}
                  </span>
                  <h3 className="text-base font-bold text-ink">{mod.milestone.titleTh}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => toggleMilestone(mod.milestone.id)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                    milestoneDone
                      ? "border-teal bg-teal text-white dark:text-[#0E1113]"
                      : "border-line bg-canvas text-ink hover:bg-subtle"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {milestoneDone ? "ผ่าน Milestone แล้ว" : "ติ๊กเมื่อทำเสร็จ"}
                </button>
              </div>
              <p className="mt-3 max-w-prose text-sm text-ink">{mod.milestone.deliverableTh}</p>
              <div className="mt-4 grid gap-3 border-t border-line pt-3 text-xs sm:grid-cols-2">
                <div>
                  <span className="font-bold text-teal">เกณฑ์ผ่าน (Pass): </span>
                  <span className="text-muted">{mod.milestone.passRubricTh}</span>
                </div>
                <div>
                  <span className="font-bold text-amber">ระดับ Production-Ready: </span>
                  <span className="text-muted">{mod.milestone.distinctionRubricTh}</span>
                </div>
              </div>
            </div>
          </section>

          {/* 7. Open Research Gaps & Curated References */}
          <section id="gaps" className="space-y-4">
            <h2 className="flex items-center gap-2 text-xl font-bold text-ink">
              <HelpCircle className="h-5 w-5 text-muted" />
              7. ช่องว่างข้อมูลที่ต้องตรวจสอบเพิ่ม & แหล่งอ้างอิงหลัก
            </h2>

            <div className="rounded-2xl border border-line bg-subtle/50 p-5">
              <h3 className="text-sm font-bold text-ink">
                Open Research Gaps (ยังไม่ยืนยันในเอกสารต้นทาง — ควรเช็ก Docs สดก่อนใช้งาน)
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                {mod.openGapsTh.map((gap) => (
                  <li key={gap}>• {gap}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
                <BookOpen className="h-4 w-4 text-teal" />
                เอกสารอ้างอิงปฐมภูมิ (Primary References)
              </h3>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {mod.references.map((ref) => (
                  <li key={ref.url} className="min-w-0">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-11 items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-teal hover:text-teal"
                    >
                      <span className="truncate">
                        <span className="mr-1.5 font-mono text-xs text-muted">
                          [{ref.groupTh}]
                        </span>
                        {ref.label}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Pedagogical Prev / Next Navigation */}
          <nav
            aria-label="เปลี่ยนโมดูลตามลำดับการเรียน"
            className="grid gap-3 border-t border-line pt-6 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/modules/${prev.slug}`}
                className="flex min-h-16 flex-col justify-center rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-teal"
              >
                <span className="flex items-center gap-1 text-xs text-muted">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  บทก่อนหน้า (ลำดับ {prev.sequencePosition})
                </span>
                <span className="mt-1 text-sm font-bold text-ink">
                  {prev.code}: {prev.titleTh}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                href={`/modules/${next.slug}`}
                className="flex min-h-16 flex-col justify-center rounded-2xl border border-teal/40 bg-teal-soft/25 p-4 text-right transition-colors hover:border-teal"
              >
                <span className="flex items-center justify-end gap-1 text-xs font-medium text-teal">
                  บทถัดไปตามแผน (ลำดับ {next.sequencePosition})
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1 text-sm font-bold text-ink">
                  {next.code}: {next.titleTh}
                </span>
              </Link>
            ) : (
              <Link
                href="/progress"
                className="flex min-h-16 flex-col justify-center rounded-2xl border border-teal/40 bg-teal-soft/25 p-4 text-right"
              >
                <span className="text-xs font-medium text-teal">จบครบ 8 โมดูล!</span>
                <span className="mt-1 text-sm font-bold text-ink">
                  ดูสรุปความคืบหน้าทั้งหมด →
                </span>
              </Link>
            )}
          </nav>
        </article>

        {/* Desktop Sticky Guided TOC Rail */}
        <aside className="hidden lg:col-span-4 lg:sticky lg:top-24 lg:block">
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-sm">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <ListTree className="h-4 w-4 text-teal" />
              <h2 className="text-sm font-bold text-ink">สารบัญ & ไกด์ไลน์การอ่าน</h2>
            </div>
            <ul className="mt-3 space-y-1.5">
              {mod.tocGuide.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block rounded-lg px-3 py-2 transition-colors hover:bg-subtle"
                  >
                    <span className="block text-xs font-semibold text-ink">
                      {item.titleTh}
                    </span>
                    <span className="block text-xs leading-snug text-muted">
                      {item.guideTh}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
