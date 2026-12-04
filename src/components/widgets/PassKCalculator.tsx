"use client";

import { useState } from "react";
import { ShieldAlert } from "lucide-react";

export function PassKCalculator() {
  const [reliabilityPct, setReliabilityPct] = useState(90);
  const [trials, setTrials] = useState(10);

  const p = reliabilityPct / 100;
  const passAtK = (1 - Math.pow(1 - p, trials)) * 100;
  const passPowK = Math.pow(p, trials) * 100;

  return (
    <section
      id="simulator"
      className="rounded-2xl border border-terracotta/35 bg-surface p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center gap-2.5 border-b border-line pb-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-terracotta-soft text-terracotta">
          <ShieldAlert className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-base font-bold text-ink">
            Interactive Lab · ความน่าเชื่อถือ pass@k vs. pass^k
          </h3>
          <p className="text-xs text-muted">
            ดูว่าทำไม Agent ที่แก้ไขข้อมูลเองได้ (Autonomous Write) จึงพังง่ายมากถ้าความแม่นยำต่อรอบไม่เข้าใกล้ 100%
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-muted">ความแม่นยำต่อ 1 รอบ (p)</span>
            <span className="font-mono text-ink">{reliabilityPct}%</span>
          </div>
          <input
            type="range"
            min={50}
            max={99}
            step={1}
            value={reliabilityPct}
            onChange={(e) => setReliabilityPct(Number(e.target.value))}
            className="w-full accent-[var(--accent-terracotta)]"
          />
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-muted">จำนวนครั้งที่รันต่อเนื่อง (k)</span>
            <span className="font-mono text-ink">{trials} รอบ</span>
          </div>
          <input
            type="range"
            min={1}
            max={15}
            step={1}
            value={trials}
            onChange={(e) => setTrials(Number(e.target.value))}
            className="w-full accent-[var(--accent-terracotta)]"
          />
        </label>
      </div>

      <div className="mt-5 grid divide-y divide-line border-t border-line pt-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="py-3 sm:py-0 sm:pr-5">
          <p className="font-mono text-xs font-semibold text-teal">
            pass@{trials} = 1 − (1 − p)^{trials}
          </p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-teal">
            {passAtK.toFixed(1)}%
          </p>
          <p className="mt-1 text-xs text-muted">
            โอกาสสำเร็จ “อย่างน้อย 1 ครั้ง” — ใช้ได้เฉพาะงานที่มีคนคอยเลือกคำตอบ (เช่น Code Assistant)
          </p>
        </div>

        <div className="py-3 sm:py-0 sm:pl-5">
          <p className="font-mono text-xs font-semibold text-terracotta">
            pass^{trials} = p^{trials}
          </p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-terracotta">
            {passPowK.toFixed(1)}%
          </p>
          <p className="mt-1 text-xs text-muted">
            โอกาสสำเร็จ “ครบทุกครั้งติดกัน” — เกณฑ์บังคับสำหรับ Autonomous Agent ที่รันคำสั่งแก้ข้อมูลจริง
          </p>
        </div>
      </div>
    </section>
  );
}
