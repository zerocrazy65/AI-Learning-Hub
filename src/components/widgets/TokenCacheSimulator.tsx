"use client";

import { useState } from "react";
import { Calculator, Sparkles } from "lucide-react";

const MODELS = [
  { id: "gemini-4-carbon", name: "Gemini 4 Carbon", inputPer1M: 4.0, outputPer1M: 20.0, cacheDiscount: 0.95 },
  { id: "gpt-6-sol", name: "GPT-6 Sol", inputPer1M: 2.0, outputPer1M: 10.0, cacheDiscount: 0.95 },
  { id: "gpt-6-astra", name: "GPT-6 Astra", inputPer1M: 8.0, outputPer1M: 40.0, cacheDiscount: 0.95 },
  { id: "claude-haiku-5.5", name: "Claude Haiku 5.5 (Router)", inputPer1M: 0.1, outputPer1M: 0.5, cacheDiscount: 0.9 },
];

export function TokenCacheSimulator() {
  const [modelIdx, setModelIdx] = useState(0);
  const [prefixTokens, setPrefixTokens] = useState(12000);
  const [outputTokens, setOutputTokens] = useState(2000);
  const [turns, setTurns] = useState(20);
  const [cacheHitPct, setCacheHitPct] = useState(90);

  const model = MODELS[modelIdx];
  const uncachedInputCost = ((prefixTokens * turns) / 1_000_000) * model.inputPer1M;
  const outputCost = ((outputTokens * turns) / 1_000_000) * model.outputPer1M;
  const totalUncached = uncachedInputCost + outputCost;

  const hitRatio = cacheHitPct / 100;
  const cachedInputCost =
    uncachedInputCost * (1 - hitRatio) +
    uncachedInputCost * hitRatio * (1 - model.cacheDiscount);
  const totalCached = cachedInputCost + outputCost;
  const savingsPct = totalUncached > 0 ? ((totalUncached - totalCached) / totalUncached) * 100 : 0;

  return (
    <section
      id="simulator"
      className="rounded-2xl border border-teal/30 bg-surface p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-soft text-teal">
            <Calculator className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-base font-bold text-ink">
              Interactive Lab · จำลองต้นทุน Token & Prompt Caching
            </h3>
            <p className="text-xs text-muted">
              ลองปรับขนาด Static Prefix และ Cache Hit % เพื่อดูผลของราคา Output ที่แพงกว่า Input 5 เท่า
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-2.5 py-1 font-mono text-xs font-medium text-teal">
          <Sparkles className="h-3 w-3" />
          ประหยัดได้ {savingsPct.toFixed(1)}%
        </span>
      </div>

      {/* Model Selector */}
      <div className="mt-4 flex flex-wrap gap-2">
        {MODELS.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setModelIdx(idx)}
            className={`min-h-10 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              idx === modelIdx
                ? "border-teal bg-teal-soft text-teal"
                : "border-line bg-canvas text-muted hover:text-ink"
            }`}
          >
            {m.name} (${m.inputPer1M}/${m.outputPer1M})
          </button>
        ))}
      </div>

      {/* Sliders */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-muted">Static Prefix Input (Tokens/รอบ)</span>
            <span className="font-mono text-ink">{prefixTokens.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={4096}
            max={60000}
            step={1024}
            value={prefixTokens}
            onChange={(e) => setPrefixTokens(Number(e.target.value))}
            className="w-full accent-[var(--accent-primary)]"
          />
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-muted">Output + Thinking (Tokens/รอบ)</span>
            <span className="font-mono text-ink">{outputTokens.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={250}
            max={12000}
            step={250}
            value={outputTokens}
            onChange={(e) => setOutputTokens(Number(e.target.value))}
            className="w-full accent-[var(--accent-primary)]"
          />
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-muted">จำนวนรอบการสนทนา (Turns)</span>
            <span className="font-mono text-ink">{turns} รอบ</span>
          </div>
          <input
            type="range"
            min={1}
            max={100}
            step={1}
            value={turns}
            onChange={(e) => setTurns(Number(e.target.value))}
            className="w-full accent-[var(--accent-primary)]"
          />
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-muted">อัตรา Cache Hit (%)</span>
            <span className="font-mono text-teal">{cacheHitPct}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={98}
            step={2}
            value={cacheHitPct}
            onChange={(e) => setCacheHitPct(Number(e.target.value))}
            className="w-full accent-[var(--accent-primary)]"
          />
        </label>
      </div>

      {/* Results */}
      <div className="mt-5 grid divide-y divide-line border-t border-line pt-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="py-3 sm:py-0 sm:pr-4">
          <p className="text-xs text-muted">ไม่ใช้ Prompt Cache</p>
          <p className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
            ${totalUncached.toFixed(4)}
          </p>
          <p className="mt-0.5 text-xs text-muted">
            Input ${uncachedInputCost.toFixed(4)} + Out ${outputCost.toFixed(4)}
          </p>
        </div>

        <div className="py-3 sm:px-4 sm:py-0">
          <p className="text-xs font-medium text-teal">เปิดใช้ Static-First Cache</p>
          <p className="mt-1 font-mono text-xl font-bold tabular-nums text-teal">
            ${totalCached.toFixed(4)}
          </p>
          <p className="mt-0.5 text-xs text-muted">
            Input ${cachedInputCost.toFixed(4)} + Out ${outputCost.toFixed(4)}
          </p>
        </div>

        <div className="py-3 sm:py-0 sm:pl-4">
          <p className="text-xs text-muted">สัดส่วนต้นทุน Output/Thinking</p>
          <p className="mt-1 font-mono text-xl font-bold tabular-nums text-amber">
            {totalCached > 0 ? Math.round((outputCost / totalCached) * 100) : 0}%
          </p>
          <p className="mt-0.5 text-xs text-muted">
            หลัง Cache แล้ว Output คือตัวกำหนดบิลหลัก
          </p>
        </div>
      </div>
    </section>
  );
}
