"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  RotateCcw,
} from "lucide-react";
import { MODULES_IN_SEQUENCE } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress-store";

export default function ProgressPage() {
  const {
    hydrated,
    completedLessons,
    completedMilestones,
    toggleLesson,
    toggleMilestone,
    resetProgress,
  } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const totalLessons = MODULES_IN_SEQUENCE.reduce(
    (sum, m) => sum + m.lessons.length,
    0
  );
  const modulesWithMilestone = MODULES_IN_SEQUENCE.filter((m) => m.milestone);
  const totalMilestones = modulesWithMilestone.length;

  const lessonPercent =
    hydrated && totalLessons > 0
      ? Math.round((completedLessons.length / totalLessons) * 100)
      : 0;
  const milestonePercent =
    hydrated && totalMilestones > 0
      ? Math.round((completedMilestones.length / totalMilestones) * 100)
      : 0;

  return (
    <div className="space-y-8 py-2">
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
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-teal uppercase">
            Personal Learning Tracker
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            ความคืบหน้าการเรียนและ Portfolio
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            ข้อมูลการติ๊กบทเรียนและ Milestone จะถูกบันทึกไว้ในเบราว์เซอร์ของคุณโดยอัตโนมัติ (localStorage)
            เรียงตามลำดับการเรียนที่แนะนำ: M1 → M3 → M2 → M4 → M6 → M5 → M7 → M8
          </p>
        </div>

        <div className="shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <RotateCcw className="h-4 w-4" />
              รีเซ็ตความคืบหน้า
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-lg border border-terracotta bg-surface p-1.5">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-10 rounded-md bg-terracotta px-3 py-1.5 text-xs font-semibold text-white"
              >
                ยืนยันลบทั้งหมด
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-10 rounded-md px-3 py-1.5 text-xs font-medium text-muted hover:bg-subtle"
              >
                ยกเลิก
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Summary Cards */}
      <section className="grid gap-4 sm:grid-cols-2" aria-label="สรุปความคืบหน้า">
        <div className="rounded-xl border border-line bg-surface p-6">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-muted">
              บทเรียนที่เรียนจบแล้ว
            </span>
            <span className="font-mono text-2xl font-bold tabular-nums text-teal">
              {hydrated ? completedLessons.length : 0} / {totalLessons}
            </span>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-subtle">
            <div
              className="h-full rounded-full bg-teal transition-all duration-300"
              style={{ width: `${lessonPercent}%` }}
            />
          </div>
          <p className="mt-2 font-mono text-xs tabular-nums text-muted">
            สำเร็จ {lessonPercent}% ของเนื้อหาทั้งหมด 8 โมดูล
          </p>
        </div>

        <div className="rounded-xl border border-line bg-surface p-6">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-muted">
              Portfolio Milestones
            </span>
            <span className="font-mono text-2xl font-bold tabular-nums text-amber">
              {hydrated ? completedMilestones.length : 0} / {totalMilestones}
            </span>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-subtle">
            <div
              className="h-full rounded-full bg-amber transition-all duration-300"
              style={{ width: `${milestonePercent}%` }}
            />
          </div>
          <p className="mt-2 font-mono text-xs tabular-nums text-muted">
            ชิ้นงานพร้อมโชว์ {milestonePercent}% ของเป้าหมายทั้งหมด
          </p>
        </div>
      </section>

      {/* Per-Module Breakdown */}
      <section className="space-y-6" aria-label="รายการบทเรียนแยกตามโมดูล">
        {MODULES_IN_SEQUENCE.map((mod) => {
          const doneInMod = hydrated
            ? mod.lessons.filter((l) => completedLessons.includes(l.id)).length
            : 0;
          const modPct = Math.round((doneInMod / mod.lessons.length) * 100);
          const milestoneDone =
            hydrated && mod.milestone
              ? completedMilestones.includes(mod.milestone.id)
              : false;

          return (
            <article
              key={mod.slug}
              className="rounded-xl border border-line bg-surface p-5 sm:p-6"
            >
              <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-teal">
                      Phase {mod.phase} · {mod.code}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-muted">
                      ({doneInMod}/{mod.lessons.length} บท · {modPct}%)
                    </span>
                  </div>
                  <h2 className="mt-1 text-lg font-bold text-ink">
                    {mod.titleTh}
                  </h2>
                </div>

                <Link
                  href={`/modules/${mod.slug}`}
                  className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-subtle px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
                >
                  เปิดอ่านโมดูล
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Lessons Checklist */}
              <ul className="mt-4 divide-y divide-line">
                {mod.lessons.map((lesson) => {
                  const checked =
                    hydrated && completedLessons.includes(lesson.id);
                  const lessonSlug = lesson.code.replaceAll(".", "-");
                  return (
                    <li key={lesson.id} className="flex items-center justify-between gap-2 py-1">
                      <button
                        type="button"
                        onClick={() => toggleLesson(lesson.id)}
                        className="flex min-h-11 flex-1 items-center gap-3 py-1.5 text-left transition-colors hover:text-teal"
                      >
                        {checked ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-teal" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-muted" />
                        )}
                        <span
                          className={`text-sm ${
                            checked ? "text-muted line-through" : "text-ink"
                          }`}
                        >
                          <span className="mr-2 font-mono text-xs text-muted">
                            {lesson.code}
                          </span>
                          {lesson.titleTh}
                        </span>
                      </button>
                      <Link
                        href={`/modules/${mod.slug}/${lessonSlug}`}
                        className="inline-flex min-h-11 shrink-0 items-center px-2.5 text-xs font-semibold text-teal hover:underline"
                      >
                        อ่าน →
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Portfolio Milestone Row */}
              {mod.milestone && (
                <div className="mt-4 border-t border-line pt-3.5">
                  <button
                    type="button"
                    onClick={() => toggleMilestone(mod.milestone!.id)}
                    className="flex min-h-11 w-full items-start gap-3 text-left"
                  >
                    <Award
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        milestoneDone ? "text-amber" : "text-muted"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="font-mono text-xs font-semibold text-amber uppercase">
                        Portfolio {mod.milestone.code}
                      </p>
                      <p
                        className={`mt-0.5 text-sm font-medium ${
                          milestoneDone ? "text-muted line-through" : "text-ink"
                        }`}
                      >
                        {mod.milestone.titleTh}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-line bg-subtle px-2.5 py-1 font-mono text-xs text-muted">
                      {milestoneDone ? "เสร็จแล้ว" : "ยังไม่เสร็จ"}
                    </span>
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
}
