import { module01 } from "@/content/th/modules/01-ai-fundamentals";
import { module02 } from "@/content/th/modules/02-ai-planning-workflow";
import { module03 } from "@/content/th/modules/03-ai-research-knowledge";
import { module04 } from "@/content/th/modules/04-ai-writing-communication";
import { module05 } from "@/content/th/modules/05-ai-content-creation";
import { module06 } from "@/content/th/modules/06-ai-data-analysis";
import { module07 } from "@/content/th/modules/07-ai-app-building";
import { module08 } from "@/content/th/modules/08-ai-app-deployment";
import type { ModuleContent } from "@/content/th/types";

/**
 * Pedagogical sequence (NOT raw 1..8):
 * Phase 1: M1 -> M3 -> M2
 * Phase 2: M4 -> M6 -> M5
 * Phase 3: M7 -> M8
 */
export const MODULES_IN_SEQUENCE: ModuleContent[] = [
  module01,
  module03,
  module02,
  module04,
  module06,
  module05,
  module07,
  module08,
];

export const MODULES_BY_SLUG: Record<string, ModuleContent> = Object.fromEntries(
  MODULES_IN_SEQUENCE.map((m) => [m.slug, m])
);

export function getModuleBySlug(slug: string): ModuleContent | undefined {
  return MODULES_BY_SLUG[slug];
}

export function getAdjacentModules(slug: string): {
  prev: ModuleContent | null;
  next: ModuleContent | null;
} {
  const idx = MODULES_IN_SEQUENCE.findIndex((m) => m.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? MODULES_IN_SEQUENCE[idx - 1] : null,
    next: idx < MODULES_IN_SEQUENCE.length - 1 ? MODULES_IN_SEQUENCE[idx + 1] : null,
  };
}
