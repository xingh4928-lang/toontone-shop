export type GameRecord = {
  streak: number;
  bestStreak: number;
  completedDates: string[];
  bestScores: Record<string, number>;
  dailyScores: Record<string, number>;
  visitCount: number;
  dailyDate: string;
  dailyPlayedSlugs: string[];
};

const STORAGE_KEY = "toontone-storage";
const DEFAULT_RECORD: GameRecord = {
  streak: 0,
  bestStreak: 0,
  completedDates: [],
  bestScores: {},
  dailyScores: {},
  visitCount: 0,
  dailyDate: "",
  dailyPlayedSlugs: [],
};

export function getStorage(): GameRecord {
  if (typeof window === "undefined") {
    return { ...DEFAULT_RECORD };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_RECORD };
    const parsed = JSON.parse(raw) as Partial<GameRecord>;
    return { ...DEFAULT_RECORD, ...parsed };
  } catch {
    return { ...DEFAULT_RECORD };
  }
}

export function setStorage(record: GameRecord) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
}

export function recordGameCompletion(characterSlug: string, score: number) {
  const record = getStorage();
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  if (record.dailyDate !== today) {
    record.dailyDate = today;
    record.dailyPlayedSlugs = [];
  }

  if (!record.completedDates.includes(today)) {
    if (record.completedDates.includes(yesterday)) {
      record.streak += 1;
    } else {
      record.streak = 1;
    }
    record.completedDates.push(today);
    if (record.streak > record.bestStreak) {
      record.bestStreak = record.streak;
    }
  }

  record.dailyScores[today] = score;

  if (!record.dailyPlayedSlugs.includes(characterSlug)) {
    record.dailyPlayedSlugs.push(characterSlug);
  }

  const currentBest = record.bestScores[characterSlug] || 0;
  if (score > currentBest) {
    record.bestScores[characterSlug] = score;
  }

  setStorage(record);
  return record;
}

export function incrementVisitCount() {
  const record = getStorage();
  record.visitCount += 1;
  setStorage(record);
  return record.visitCount;
}

export function getTodaysScore(): number | null {
  const record = getStorage();
  const today = new Date().toISOString().split("T")[0];
  return record.dailyScores[today] ?? null;
}
