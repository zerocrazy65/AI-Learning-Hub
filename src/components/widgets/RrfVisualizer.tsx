"use client";

import { useState } from "react";
import { GitMerge } from "lucide-react";

interface DocRow {
  id: string;
  titleTh: string;
  vecRank: number;
  lexRank: number;
}

const INITIAL_DOCS: DocRow[] = [
  { id: "C1", titleTh: "เอกสาร A: ตรงทั้งความหมายและคีย์เวิร์ด (PostgreSQL halfvec HNSW)", vecRank: 2, lexRank: 1 },
  { id: "C2", titleTh: "เอกสาร B: ตรงความหมายเชิงลึก แต่ไม่ตรงคำเป๊ะ", vecRank: 1, lexRank: 18 },
  { id: "C3", titleTh: "เอกสาร C: ตรงคำค้น Error Code เป๊ะ (Issue #835)", vecRank: 14, lexRank: 2 },
];

export function RrfVisualizer() {
  const [docs, setDocs] = useState<DocRow[]>(INITIAL_DOCS);
  const k = 60;

  const updateRank = (id: string, field: "vecRank" | "lexRank", val: number) => {
    setDocs((prev) => prev.map((d) => (d.id === id ? { ...d, [field]: val } : d)));
  };

  const ranked = [...docs]
    .map((d) => ({
      ...d,
      score: 1 / (k + d.vecRank) + 1 / (k + d.lexRank),
    }))
    .sort((a, b) => b.score - a.score);

  return (
    <section
      id="simulator"
      className="rounded-2xl border border-teal/30 bg-surface p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center gap-2.5 border-b border-line pb-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-soft text-teal">
          <GitMerge className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-base font-bold text-ink">
            Interactive Lab · จำลอง Reciprocal Rank Fusion (RRF, k = 60)
          </h3>
          <p className="text-xs text-muted">
            ลองสลับอันดับจาก Vector Search และ Keyword Search เพื่อดูว่าสูตร RRF รวมผลลัพธ์โดยไม่ต้องจูนสเกลคะแนนอย่างไร
          </p>
        </div>
      </div>

      <div className="mt-4 divide-y divide-line">
        {docs.map((doc) => (
          <div key={doc.id} className="py-3.5 first:pt-0">
            <p className="text-xs font-semibold text-ink">
              <span className="mr-2 rounded bg-teal-soft px-1.5 py-0.5 font-mono text-xs text-teal">
                [{doc.id}]
              </span>
              {doc.titleTh}
            </p>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              <label className="block">
                <div className="flex justify-between text-xs text-muted">
                  <span>Dense Vector Rank (halfvec)</span>
                  <span className="font-mono tabular-nums text-ink">#{doc.vecRank}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={30}
                  value={doc.vecRank}
                  onChange={(e) => updateRank(doc.id, "vecRank", Number(e.target.value))}
                  className="mt-1 w-full accent-[var(--accent-primary)]"
                />
              </label>
              <label className="block">
                <div className="flex justify-between text-xs text-muted">
                  <span>Lexical Keyword Rank (tsvector)</span>
                  <span className="font-mono tabular-nums text-ink">#{doc.lexRank}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={30}
                  value={doc.lexRank}
                  onChange={(e) => updateRank(doc.id, "lexRank", Number(e.target.value))}
                  className="mt-1 w-full accent-[var(--accent-amber)]"
                />
              </label>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2 border-t border-line pt-4">
        <p className="text-xs font-semibold text-teal">ผลลัพธ์การจัดอันดับหลังรวมด้วย SQL RRF (k = 60)</p>
        <ol className="mt-2 divide-y divide-line text-sm">
          {ranked.map((item, idx) => (
            <li
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-2 py-2.5"
            >
              <span className="font-medium text-ink">
                <span className="mr-2 font-mono text-xs text-teal">อันดับ {idx + 1}</span>
                [{item.id}] {item.titleTh.split(":")[0]}
              </span>
              <span className="font-mono text-xs font-semibold tabular-nums text-teal">
                RRF = {item.score.toFixed(5)}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
