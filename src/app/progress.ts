
export type StudyProgress = {
  xp: number;
  completedQuizzes: number;
  completedMemoryGames: number;
  bestQuizScore: number;
  lastQuizScore: number;
};

const STORAGE_KEY = "studyquest-progress";

export const defaultProgress: StudyProgress = {
  xp: 0,
  completedQuizzes: 0,
  completedMemoryGames: 0,
  bestQuizScore: 0,
  lastQuizScore: 0,
};

export function loadProgress(): StudyProgress {
  if (typeof window === "undefined") {
    return defaultProgress;
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return defaultProgress;

    const parsed = JSON.parse(saved);

    return {
      ...defaultProgress,
      ...parsed,
    };
  } catch {
    return defaultProgress;
  }
}

function saveProgress(progress: StudyProgress) {
  if (typeof window === "undefined") return;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function saveQuizResult(
  score: number,
  total: number
): StudyProgress {
  const current = loadProgress();
  const earnedXP = 20 + score * 10;

  const updated: StudyProgress = {
    ...current,
    xp: current.xp + earnedXP,
    completedQuizzes: current.completedQuizzes + 1,
    bestQuizScore: Math.max(current.bestQuizScore, score),
    lastQuizScore: score,
  };

  saveProgress(updated);
  return updated;
}

export function saveMemoryResult(): StudyProgress {
  const current = loadProgress();

  const updated: StudyProgress = {
    ...current,
    xp: current.xp + 50,
    completedMemoryGames: current.completedMemoryGames + 1,
  };

  saveProgress(updated);
  return updated;
}
