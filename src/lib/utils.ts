export type ScoreTier = 'gold' | 'silver' | 'bronze' | 'none';

export function getScoreTier(score: number): ScoreTier {
  if (score >= 90) return 'gold';
  if (score >= 70) return 'silver';
  if (score >= 50) return 'bronze';
  return 'none';
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatScore(score: number): string {
  return Math.round(score).toString();
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}