"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  Code2,
  Lightbulb,
  ListTree,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import type { LessonDeepDive, LessonItem, ModuleContent } from "@/content/th/types";
import { useProgress } from "@/lib/progress-store";

interface AdjacentLessonLink {
  href: string;
  code: string;
  titleTh: string;
  modCode: string;
}

interface Props {
  mod: ModuleContent;
  lesson: LessonItem;
  lessonSlug: string;
  deepDive: LessonDeepDive;
  prev: AdjacentLessonLink | null;
  next: AdjacentLessonLink | null;
  globalPosition: number;
  totalLessons: number;
}

export function LessonViewClient({
  mod,
  lesson,
  deepDive,
  prev,
  next,
  globalPosition,
  totalLessons,
}: Props) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { hydrated, completedLessons, toggleLesson } = useProgress();
  const isDone = hydrated && completedLessons.includes(lesson.id);

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted">
        <Link href="/" className="hover:text-teal hover:underline">
          หน้าหลัก
        </Link>
        <span>/</span>
        <Link href={`/modules/${mod.slug}`} className="hover:text-teal hover:underline">
          {mod.code}: {mod.titleTh}
        </Link>
        <span>/</span>
        <span className="font-semibold text-ink">บท {lesson.code}</span>
      </nav>

      {/* Mobile Collapsible Module Lesson Switcher */}
      <div className="sticky top-16 z-30 rounded-2xl border border-line bg-surface/95 px-4 py-2.5 shadow-xs backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
          className="flex min-h-11 w-full items-center justify-between text-left text-sm font-semibold text-ink"
        >
          <span className="flex items-center gap-2">
            <ListTree className="h-4 w-4 text-teal" />
            บทเรียนใน {mod.code} ({mod.lessons.length} บท)
          </span>
          <ChevronDown
            className={`h-4 w-4 text-muted transition-transform ${mobileMenuOpen ? "rotate-180" : ""}`}
          />
        </button>
        {mobileMenuOpen && (
          <ul className="mt-2 max-h-72 space-y-1 overflow-y-auto border-t border-line pt-2.5">
            {mod.lessons.map((item) => {
              const slug = item.code.replaceAll(".", "-");
              const active = item.id === lesson.id;
              const done = hydrated && completedLessons.includes(item.id);
              return (
                <li key={item.id}>
                  <Link
                    href={`/modules/${mod.slug}/${slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs ${
                      active
                        ? "bg-teal-soft font-semibold text-teal"
                        : "text-ink hover:bg-subtle"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-muted" />
                    )}
                    <span>
                      <span className="mr-1.5 font-mono">{item.code}</span>
                      {item.titleTh}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Main 2-Column Reading Layout */}
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <article className="min-w-0 space-y-8 lg:col-span-8">
          {/* Lesson Header */}
          <header className="space-y-4 border-b border-line pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-teal/30 bg-teal-soft px-3 py-1 font-mono text-xs font-bold text-teal">
                {mod.code} · บท {lesson.code}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-subtle px-2.5 py-1 font-mono text-xs text-muted">
                <Clock className="h-3.5 w-3.5" />
                {lesson.hours} ชม.
              </span>
              <span className="rounded-full bg-subtle px-2.5 py-1 font-mono text-xs tabular-nums text-muted">
                บทที่ {globalPosition} / {totalLessons}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold leading-snug tracking-tight text-ink sm:text-3xl">
              {lesson.titleTh}
            </h1>

            <p className="max-w-prose text-sm leading-relaxed text-muted sm:text-base">
              {lesson.summaryTh}
            </p>
          </header>

          {/* Why It Matters */}
          <section className="rounded-2xl border border-teal/30 bg-teal-soft/20 px-5 py-4">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal">
              <BookOpen className="h-4 w-4" />
              ทำไมเรื่องนี้ถึงสำคัญ (Context from Deep Research)
            </p>
            <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink sm:text-base">
              {deepDive.whyItMattersTh}
            </p>
          </section>

          {/* Deep-Dive Content Sections */}
          <div className="space-y-8">
            {deepDive.sections.map((sec) => (
              <section key={sec.headingTh} className="space-y-3">
                <h2 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
                  {sec.headingTh}
                </h2>
                <p className="max-w-prose text-sm leading-relaxed text-ink sm:text-base">
                  {sec.bodyTh}
                </p>
                {sec.bulletsTh && sec.bulletsTh.length > 0 && (
                  <ul className="space-y-2.5 pt-1">
                    {sec.bulletsTh.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted sm:text-base"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                        <span className="max-w-prose">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Practical Code / Config Example */}
          {deepDive.codeExample && (
            <section className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="flex items-center justify-between gap-2 border-b border-line bg-subtle/60 px-4 py-2.5">
                <p className="flex items-center gap-2 text-xs font-bold text-ink">
                  <Code2 className="h-4 w-4 text-teal" />
                  {deepDive.codeExample.titleTh}
                </p>
                <span className="rounded bg-surface px-2 py-0.5 font-mono text-xs uppercase text-muted">
                  {deepDive.codeExample.lang}
                </span>
              </div>
              <div className="overflow-x-auto p-4">
                <pre className="font-mono text-xs leading-relaxed text-ink">
                  {deepDive.codeExample.code}
                </pre>
              </div>
            </section>
          )}

          {/* Do vs. Don't */}
          <section className="grid gap-4 sm:grid-cols-2" aria-label="สิ่งที่ควรทำและข้อควรระวัง">
            <div className="rounded-2xl border border-teal/30 bg-surface p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold text-teal">
                <ThumbsUp className="h-4 w-4" />
                ควรทำ (Do)
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink sm:text-sm">
                {deepDive.doListTh.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-terracotta/35 bg-surface p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold text-terracotta">
                <ThumbsDown className="h-4 w-4" />
                ห้ามทำ / กับดัก (Don&apos;t)
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink sm:text-sm">
                {deepDive.dontListTh.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Key Takeaway + Completion Button */}
          <section className="rounded-2xl border border-amber/35 bg-amber-soft/25 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-amber">
              <Lightbulb className="h-5 w-5" />
              <h2 className="text-sm font-bold uppercase tracking-wide">
                สรุปใจความสำคัญบทนี้ (Key Takeaway)
              </h2>
            </div>
            <p className="mt-2 max-w-prose text-sm font-medium leading-relaxed text-ink sm:text-base">
              {deepDive.keyTakeawayTh}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-amber/25 pt-4">
              <Link
                href={`/modules/${mod.slug}`}
                className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-muted hover:text-teal"
              >
                <ArrowLeft className="h-4 w-4" />
                กลับไปหน้าภาพรวม {mod.code}
              </Link>
              <button
                type="button"
                onClick={() => toggleLesson(lesson.id)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                  isDone
                    ? "border-teal bg-teal text-white dark:text-[#0E1113]"
                    : "border-line bg-surface text-ink hover:border-teal hover:text-teal"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isDone ? "เรียนจบบทนี้แล้ว" : "ติ๊กว่าอ่านจบบทนี้"}
              </button>
            </div>
          </section>

          {/* Prev / Next Lesson Navigation */}
          <nav
            aria-label="เปลี่ยนบทเรียน"
            className="grid gap-3 border-t border-line pt-6 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={prev.href}
                className="flex min-h-16 flex-col justify-center rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-teal"
              >
                <span className="flex items-center gap-1 text-xs text-muted">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  บทก่อนหน้า ({prev.modCode} · {prev.code})
                </span>
                <span className="mt-1 text-sm font-bold text-ink">{prev.titleTh}</span>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                href={next.href}
                className="flex min-h-16 flex-col justify-center rounded-2xl border border-teal/40 bg-teal-soft/25 p-4 text-right transition-colors hover:border-teal"
              >
                <span className="flex items-center justify-end gap-1 text-xs font-medium text-teal">
                  บทถัดไป ({next.modCode} · {next.code})
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1 text-sm font-bold text-ink">{next.titleTh}</span>
              </Link>
            ) : (
              <Link
                href="/progress"
                className="flex min-h-16 flex-col justify-center rounded-2xl border border-teal/40 bg-teal-soft/25 p-4 text-right"
              >
                <span className="text-xs font-medium text-teal">อ่านครบทั้ง 45 บทแล้ว!</span>
                <span className="mt-1 text-sm font-bold text-ink">
                  ดูสรุปความคืบหน้าทั้งหมด →
                </span>
              </Link>
            )}
          </nav>
        </article>

        {/* Desktop Sticky Lesson Rail */}
        <aside className="hidden lg:col-span-4 lg:sticky lg:top-24 lg:block">
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-xs">
            <div className="border-b border-line pb-3">
              <Link
                href={`/modules/${mod.slug}`}
                className="font-mono text-xs font-semibold text-teal hover:underline"
              >
                ← ภาพรวม {mod.code}
              </Link>
              <h2 className="mt-1 text-sm font-bold text-ink">{mod.titleTh}</h2>
            </div>

            <ul className="mt-3 space-y-1">
              {mod.lessons.map((item) => {
                const slug = item.code.replaceAll(".", "-");
                const active = item.id === lesson.id;
                const done = hydrated && completedLessons.includes(item.id);
                return (
                  <li key={item.id}>
                    <Link
                      href={`/modules/${mod.slug}/${slug}`}
                      className={`flex min-h-11 items-start gap-2.5 rounded-lg px-3 py-2 text-xs transition-colors ${
                        active
                          ? "bg-teal-soft font-semibold text-teal"
                          : "text-ink hover:bg-subtle"
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                      )}
                      <span className="leading-snug">
                        <span className="mr-1.5 font-mono">{item.code}</span>
                        {item.titleTh}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
