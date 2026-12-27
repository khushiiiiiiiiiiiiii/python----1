import { DEFAULT_TOPIC_ID } from "../data/curriculum";
import type { AcademyProgress } from "../types/academy";

const STORAGE_KEY = "pinkpy_academy_progress_v1";

export function createDefaultProgress(): AcademyProgress {
  return {
    completedTopicIds: [],
    revisionTopicIds: [],
    weakConcepts: {},
    crowns: [],
    exerciseAttempts: {},
    completedProjectIds: [],
    passedAssessmentIds: [],
    cachedLessons: {},
    lastTopicId: DEFAULT_TOPIC_ID,
  };
}

export function loadProgress(): AcademyProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<AcademyProgress>;
    return {
      ...createDefaultProgress(),
      ...parsed,
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: AcademyProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
