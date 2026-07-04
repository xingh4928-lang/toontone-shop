import characters from "@/data/characters.json";
import { Character } from "../types/character";
import { getStorage, setStorage } from "./storage";

export function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function getDailyCharacter(date: Date = new Date()): Character {
  const salt = "toontone-daily-2026";
  const dateStr = date.toISOString().split("T")[0];
  const h = hash(dateStr + salt);
  const index = h % characters.length;
  return characters[index] as Character;
}

export function getDailyQueue(date: Date = new Date()): Character[] {
  const salt = "toontone-daily-2026-queue";
  const dateStr = date.toISOString().split("T")[0];
  const list = [...characters] as Character[];
  const seed = hash(dateStr + salt);
  const random = seededRandom(seed);

  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }

  return list;
}

export function getNextDailyCharacter(
  date: Date = new Date(),
): Character | null {
  const queue = getDailyQueue(date);
  const record = getStorage();
  const today = date.toISOString().split("T")[0];

  if (record.dailyDate !== today) {
    record.dailyDate = today;
    record.dailyPlayedSlugs = [];
    setStorage(record);
  }

  const unplayed = queue.find((c) => !record.dailyPlayedSlugs.includes(c.slug));
  return unplayed || null;
}

export function getDayNumber(date: Date = new Date()): number {
  const start = new Date("2026-07-03T00:00:00Z");
  const now = new Date(date.toISOString().split("T")[0] + "T00:00:00Z");
  return (
    Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
  );
}

export function formatDateUTC(date: Date = new Date()): string {
  return date.toISOString().split("T")[0];
}
