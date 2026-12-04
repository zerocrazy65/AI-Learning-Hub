"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Clock,
  Compass,
  Sparkles,
} from "lucide-react";
import { PHASES_TH, PROGRAM_STATS, ROLE_READING_GUIDES } from "@/content/th/roadmap";
import { MODULES_BY_SLUG, MODULES_IN_SEQUENCE } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress-store";

const ACCENT_STYLES = {
  teal: {
    badge: "bg-teal-soft text-teal border-teal/30",
    border: "border-teal/30 hover:border-teal",
    bar: "bg-teal",
  },
  amber: {
    badge: "bg-amber-soft text-amber border-amber/30",
    border: "border-amber/30 hover:border-amber",
    bar: "bg-amber",
  },
  terracotta: {
    badge: "bg-terracotta-soft text-terracotta border-terracotta/30",
    border: "border-terracotta/30 hover:border-terracotta",
    bar: "bg-terracotta",
  },
};

export function RoadmapClient() {
  const [selectedRole, setSelectedRole] = useState(ROLE_READING_GUIDES[0].id);
  const { hydrated, completedLessons, completedMilestones } = useProgress();

  const activeGuide =
    ROLE_READING_GUIDES.find((r) => r.id === selectedRole) ?? ROLE_READING_GUIDES[0];

  const totalPct = hydrated
    ? Math.round((completedLessons.length / PROGRAM_STATS.totalLessons) * 100)
    : 0;

  return (
    <div className="space-y-12">
      {/* Live Progress Strip */}
      <section className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal">
              ความคืบหน้าการเรียนของคุณ
            </p>
            <h2 className="mt-1 text-lg font-bold text-ink sm:text-xl">
              {hydrated
                ? `เรียนจบแล้ว ${completedLessons.length} จาก ${PROGRAM_STATS.totalLessons} บทเรียน · ${completedMilestones.length}/${PROGRAM_STATS.totalMilestones} Milestones`
                : "กำลังโหลดความคืบหน้า..."}
            </h2>
          </div>
          <Link
            href="/progress"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle"
          >
            <CheckCircle2 className="h-4 w-4 text-teal" />
            จัดการเช็กลิสต์ทั้งหมด
          </Link>
        </div>
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-subtle">
          <div
            className="h-full rounded-full bg-teal transition-all duration-500"
            style={{ width: `${totalPct}%` }}
          />
        </div>
      </section>

      {/* Role-Based Reading Guideline ("ควรเริ่มอ่านตรงไหนดี?") */}
      <section id="study-guide" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Compass className="h-5 w-5 text-amber" />
          <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
            ไกด์ไลน์: คุณควรเริ่มอ่านตรงไหนดี?
          </h2>
        </div>
        <p className="max-w-3xl text-sm text-muted sm:text-base">
          เลือกสายงานที่ตรงกับคุณเพื่อดูลำดับการอ่านที่คุ้มค่าที่สุด (หลักสูตรนี้ออกแบบให้เรียน{" "}
          <span className="font-mono font-semibold text-ink">M1 → M3 → M2</span> ก่อนเสมอ เพื่อไม่ให้สร้าง Agent บนข้อมูลหลอน)
        </p>

        <div className="flex flex-wrap gap-2">
          {ROLE_READING_GUIDES.map((guide) => (
            <button
              key={guide.id}
              type="button"
              onClick={() => setSelectedRole(guide.id)}
              className={`min-h-11 rounded-xl border px-4 py-2 text-left text-sm font-medium transition-colors ${
                selectedRole === guide.id
                  ? "border-teal bg-teal-soft text-teal"
                  : "border-line bg-surface text-muted hover:bg-subtle hover:text-ink"
              }`}
            >
              {guide.roleTh}
            </button>
          ))}
        </div>

        <motion.div
          key={activeGuide.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="rounded-2xl border border-line bg-surface p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-amber-soft px-3 py-1 text-xs font-semibold text-amber">
              {activeGuide.badgeTh}
            </span>
            <Link
              href={`/modules/${activeGuide.firstModuleSlug}`}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-teal hover:underline"
            >
              เริ่มอ่านบทแนะนำทันที
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-3 text-sm text-ink sm:text-base">{activeGuide.descriptionTh}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {activeGuide.recommendedPath.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-lg border border-line bg-canvas px-2.5 py-1 font-mono text-xs font-semibold text-ink">
                  {step}
                </span>
                {i < activeGuide.recommendedPath.length - 1 && (
                  <span className="text-xs text-muted">→</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Interactive 3-Phase Roadmap */}
      <section id="roadmap" className="space-y-10">
        <div className="flex items-center gap-2.5">
          <BookMarked className="h-5 w-5 text-teal" />
          <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
            สารบัญหลักสูตรทั้ง 8 โมดูล (เรียงตามลำดับการเรียนจริง)
          </h2>
        </div>

        {PHASES_TH.map((phase) => {
          const style = ACCENT_STYLES[phase.accent];
          return (
            <div
              key={phase.phase}
              className="space-y-5 border-t border-line pt-8 first:border-t-0 first:pt-0"
            >
              {/* Phase Header with Custom Editorial Illustration */}
              <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="min-w-0 space-y-2 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${style.badge}`}
                    >
                      {phase.labelTh}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted">
                      <Clock className="h-3.5 w-3.5" />
                      {phase.hours} ชั่วโมง
                    </span>
                  </div>
                  <p className="text-sm text-muted sm:text-base">{phase.whyTh}</p>
                </div>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-line lg:col-span-5">
                  <Image
                    src={phase.image}
                    alt={phase.labelTh}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>

              {/* Modules in this Phase */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {phase.moduleSlugs.map((slug) => {
                  const mod = MODULES_BY_SLUG[slug];
                  if (!mod) return null;
                  const doneCount = hydrated
                    ? mod.lessons.filter((l) => completedLessons.includes(l.id)).length
                    : 0;
                  const modPct = Math.round((doneCount / mod.lessons.length) * 100);

                  return (
                    <Link
                      key={mod.slug}
                      href={`/modules/${mod.slug}`}
                      className={`group flex flex-col justify-between rounded-xl border bg-surface p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-sm ${style.border}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-muted">
                            ลำดับที่ {mod.sequencePosition} · {mod.code}
                          </span>
                          <span className="font-mono text-xs text-muted">
                            {mod.hours} ชม.
                          </span>
                        </div>
                        <h3 className="mt-2 text-base font-bold leading-snug text-ink group-hover:text-teal">
                          {mod.titleTh}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">
                          {mod.subtitleTh}
                        </p>

                        {/* Short Reading Guideline Callout */}
                        <p className="mt-3 border-l-2 border-teal pl-3 text-xs leading-relaxed text-ink">
                          <span className="font-semibold text-teal">โฟกัสหลัก: </span>
                          {mod.readingGuide.focusPointsTh[0]}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-line pt-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-1 text-muted">
                            {mod.widget && (
                              <span className="inline-flex items-center gap-1 rounded bg-teal-soft px-2 py-0.5 font-mono text-xs font-medium text-teal">
                                <Sparkles className="h-3 w-3" />
                                Interactive Lab
                              </span>
                            )}
                          </span>
                          <span className="font-mono text-xs tabular-nums text-muted">
                            {doneCount}/{mod.lessons.length} บท
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                          <div
                            className={`h-full rounded-full transition-all ${style.bar}`}
                            style={{ width: `${modPct}%` }}
                          />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* Quick Index Table for Fast Jumping */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <h2 className="text-lg font-bold text-ink">ตารางสรุปสารบัญแบบย่อ (Quick Index)</h2>
        <p className="mt-1 text-xs text-muted">
          ดูภาพรวมทุกโมดูลในตารางเดียว เลื่อนซ้าย-ขวาได้บนมือถือ
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-subtle/60 text-xs text-muted">
                <th className="px-3 py-2.5 font-semibold">ลำดับ</th>
                <th className="px-3 py-2.5 font-semibold">โมดูล</th>
                <th className="px-3 py-2.5 font-semibold">ชั่วโมง</th>
                <th className="px-3 py-2.5 font-semibold">ไกด์ไลน์ว่าควรอ่านอะไร</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {MODULES_IN_SEQUENCE.map((m) => (
                <tr key={m.slug} className="hover:bg-subtle/40">
                  <td className="px-3 py-2.5 font-mono text-xs font-semibold text-teal">
                    {m.sequencePosition}. {m.code}
                  </td>
                  <td className="px-3 py-2.5 font-medium">
                    <Link href={`/modules/${m.slug}`} className="text-ink hover:text-teal hover:underline">
                      {m.titleTh}
                    </Link>
                  </td>
                  <td className="px-3 py-2.5 font-mono text-xs text-muted">{m.hours}h</td>
                  <td className="px-3 py-2.5 text-xs text-muted">{m.readingGuide.focusPointsTh[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
