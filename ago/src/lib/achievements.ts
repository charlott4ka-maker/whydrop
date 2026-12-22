import { expected, type Item } from "./items";
import { daysSince } from "./time";

/** Milestones reward real completed actions, regardless of the chosen cadence. */
export const ACHIEVEMENT_MILESTONES = [1, 5, 10, 25, 50, 100] as const;

export function repeatStreak(item: Item, now = new Date()): number {
  const interval = expected(item);
  if (!interval || item.marks.length < 2) return 0;

  const marks = [...item.marks]
    .map((mark) => new Date(mark.at).getTime())
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  if (marks.length < 2) return 0;

  // Allow a small grace window so a late repeat does not erase progress.
  const grace = Math.max(2, Math.ceil(interval * 0.2));
  if (daysSince(new Date(marks[marks.length - 1]).toISOString(), now) > interval + grace) return 0;

  let streak = 1;
  for (let i = marks.length - 1; i > 0; i--) {
    const gap = Math.round((marks[i] - marks[i - 1]) / 864e5);
    if (gap > 0 && gap <= interval + grace) streak++;
    else break;
  }
  return streak;
}

export function nextAchievement(total: number): number | null {
  return ACHIEVEMENT_MILESTONES.find((milestone) => milestone > total) ?? null;
}
