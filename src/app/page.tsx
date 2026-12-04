import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck } from "lucide-react";
import { EVALUATION_GATES, PROGRAM_STATS } from "@/content/th/roadmap";
import { RoadmapClient } from "@/components/home/RoadmapClient";

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Editorial Hero Section */}
      <section className="overflow-hidden rounded-3xl border border-line bg-surface shadow-sm">
        <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal-soft px-3 py-1 text-xs font-semibold text-teal">
              <span>หลักสูตร AI Engineering สำหรับ Web Developer · ฉบับภาษาไทย</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
              เปลี่ยนจากผู้ใช้แชต AI สู่{" "}
              <span className="text-teal">Production AI Engineer</span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              หลักสูตรวิศวกรรม AI ครบวงจร <strong className="text-ink">{PROGRAM_STATS.totalHours} ชั่วโมง</strong>{" "}
              ({PROGRAM_STATS.totalHoursWithProjects} ชม. รวมโปรเจกต์ Portfolio) สำหรับนักพัฒนาเว็บ{" "}
              <code className="rounded bg-subtle px-1.5 py-0.5 text-xs text-ink">TypeScript</code> ·{" "}
              <code className="rounded bg-subtle px-1.5 py-0.5 text-xs text-ink">Next.js</code> ·{" "}
              <code className="rounded bg-subtle px-1.5 py-0.5 text-xs text-ink">PostgreSQL</code>{" "}
              จัดเรียงการเล่าเรื่องใหม่ให้อ่านสนุก มีภาพประกอบ สารบัญไกด์ไลน์ และเครื่องมือจำลอง Interactive
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 divide-x divide-line border-y border-line py-3 sm:max-w-md">
              <div className="pr-3">
                <p className="font-mono text-xl font-bold tabular-nums text-ink">{PROGRAM_STATS.totalModules}</p>
                <p className="text-xs text-muted">โมดูลหลัก</p>
              </div>
              <div className="px-3">
                <p className="font-mono text-xl font-bold tabular-nums text-ink">{PROGRAM_STATS.totalLessons}</p>
                <p className="text-xs text-muted">บทเรียนย่อย</p>
              </div>
              <div className="pl-3">
                <p className="font-mono text-xl font-bold tabular-nums text-teal">{PROGRAM_STATS.labRatio}</p>
                <p className="text-xs text-muted">เน้นลงมือทำ Lab</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/modules/01-ai-fundamentals"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:text-[#0E1113]"
              >
                เริ่มเรียน Module 01
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/stack"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-line bg-canvas px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-subtle"
              >
                <Layers className="h-4 w-4 text-teal" />
                ดูมาตรฐาน STACK-LOCK
              </Link>
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line lg:col-span-5">
            <Image
              src="/images/hero-hub.jpg"
              alt="ภาพประกอบสถาปัตยกรรม AI Learning Hub"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Interactive Roadmap, Study Guide & Progress */}
      <RoadmapClient />

      {/* 5 Evaluation Gates */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-terracotta" />
          <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
            5 ด่านประเมินผลก่อนข้ามเฟส (Evaluation Gates)
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {EVALUATION_GATES.map((gate) => (
            <div
              key={gate.id}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-ink sm:text-base">{gate.gateTh}</h3>
              </div>
              <div className="mt-3 space-y-2 text-xs leading-relaxed">
                <p className="text-muted">
                  <strong className="text-teal">เกณฑ์ผ่าน (Pass):</strong> {gate.passCriteriaTh}
                </p>
                <p className="text-muted">
                  <strong className="text-amber">ระดับ Production-Ready:</strong>{" "}
                  {gate.distinctionCriteriaTh}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
