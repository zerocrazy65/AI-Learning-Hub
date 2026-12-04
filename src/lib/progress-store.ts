"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "ai-learning-hub-progress-v1";

export interface ProgressState {
  completedLessons: string[];
  completedMilestones: string[];
}

const DEFAULT_STATE: ProgressState = {
  completedLessons: [],
  completedMilestones: [],
};

function readStorage(): ProgressState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      completedMilestones: Array.isArray(parsed.completedMilestones) ? parsed.completedMilestones : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readStorage());
    setHydrated(true);

    const onStorage = () => setState(readStorage());
    window.addEventListener("storage", onStorage);
    window.addEventListener("ai-hub-progress-change", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("ai-hub-progress-change", onStorage);
    };
  }, []);

  const persist = useCallback((next: ProgressState) => {
    setState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("ai-hub-progress-change"));
    }
  }, []);

  const toggleLesson = useCallback(
    (lessonId: string) => {
      const current = readStorage();
      const exists = current.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? current.completedLessons.filter((id) => id !== lessonId)
        : [...current.completedLessons, lessonId];
      persist({ ...current, completedLessons });
    },
    [persist]
  );

  const toggleMilestone = useCallback(
    (milestoneId: string) => {
      const current = readStorage();
      const exists = current.completedMilestones.includes(milestoneId);
      const completedMilestones = exists
        ? current.completedMilestones.filter((id) => id !== milestoneId)
        : [...current.completedMilestones, milestoneId];
      persist({ ...current, completedMilestones });
    },
    [persist]
  );

  const resetProgress = useCallback(() => {
    persist(DEFAULT_STATE);
  }, [persist]);

  return {
    hydrated,
    completedLessons: state.completedLessons,
    completedMilestones: state.completedMilestones,
    toggleLesson,
    toggleMilestone,
    resetProgress,
  };
}
