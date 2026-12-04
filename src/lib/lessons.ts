import { M01_LESSONS } from "@/content/th/lessons/m01";
import { M02_LESSONS } from "@/content/th/lessons/m02";
import { M03_LESSONS } from "@/content/th/lessons/m03";
import { M04_LESSONS } from "@/content/th/lessons/m04";
import { M05_LESSONS } from "@/content/th/lessons/m05";
import { M06_LESSONS } from "@/content/th/lessons/m06";
import { M07_LESSONS } from "@/content/th/lessons/m07";
import { M08_LESSONS } from "@/content/th/lessons/m08";
import type { LessonDeepDive, LessonItem, ModuleContent } from "@/content/th/types";
import { MODULES_IN_SEQUENCE, getModuleBySlug } from "./curriculum";

const ALL_DEEP_DIVES: Record<string, LessonDeepDive> = {
  ...M01_LESSONS,
  ...M02_LESSONS,
  ...M03_LESSONS,
  ...M04_LESSONS,
  ...M05_LESSONS,
  ...M06_LESSONS,
  ...M07_LESSONS,
  ...M08_LESSONS,
};

export function toLessonSlug(code: string): string {
  return code.replaceAll(".", "-");
}

export interface FlatLessonRef {
  mod: ModuleContent;
  lesson: LessonItem;
  lessonSlug: string;
  href: string;
}

export const ALL_LESSONS_IN_SEQUENCE: FlatLessonRef[] = MODULES_IN_SEQUENCE.flatMap((mod) =>
  mod.lessons.map((lesson) => {
    const lessonSlug = toLessonSlug(lesson.code);
    return {
      mod,
      lesson,
      lessonSlug,
      href: `/modules/${mod.slug}/${lessonSlug}`,
    };
  })
);

export function getAllLessonParams(): { slug: string; lessonSlug: string }[] {
  return ALL_LESSONS_IN_SEQUENCE.map((item) => ({
    slug: item.mod.slug,
    lessonSlug: item.lessonSlug,
  }));
}

export function getLessonPageData(modSlug: string, lessonSlug: string) {
  const mod = getModuleBySlug(modSlug);
  if (!mod) return null;

  const lesson = mod.lessons.find((l) => toLessonSlug(l.code) === lessonSlug);
  if (!lesson) return null;

  const deepDive = ALL_DEEP_DIVES[lesson.id];
  if (!deepDive) return null;

  const flatIdx = ALL_LESSONS_IN_SEQUENCE.findIndex((item) => item.lesson.id === lesson.id);
  const prev = flatIdx > 0 ? ALL_LESSONS_IN_SEQUENCE[flatIdx - 1] : null;
  const next =
    flatIdx >= 0 && flatIdx < ALL_LESSONS_IN_SEQUENCE.length - 1
      ? ALL_LESSONS_IN_SEQUENCE[flatIdx + 1]
      : null;

  return {
    mod,
    lesson,
    lessonSlug,
    deepDive,
    prev: prev
      ? {
          href: prev.href,
          code: prev.lesson.code,
          titleTh: prev.lesson.titleTh,
          modCode: prev.mod.code,
        }
      : null,
    next: next
      ? {
          href: next.href,
          code: next.lesson.code,
          titleTh: next.lesson.titleTh,
          modCode: next.mod.code,
        }
      : null,
    globalPosition: flatIdx + 1,
    totalLessons: ALL_LESSONS_IN_SEQUENCE.length,
  };
}
