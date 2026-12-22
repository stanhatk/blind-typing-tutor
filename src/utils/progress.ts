import { getStorageItem, setStorageItem } from "./storage";

/**
 * Daily practice progress, kept only in this browser: time practiced per day,
 * days in a row and best speed.
 */
export const DAILY_GOAL_MINUTES = 10;
const GOAL_SEC = DAILY_GOAL_MINUTES * 60;

const STORAGE_KEY = "practiceProgress";
// Slower than this per character is a break, not practice
const MAX_SEC_PER_CHAR = 5;
// A few characters typed quickly would make an unrealistic best speed
const MIN_CHARS_FOR_BEST = 20;
const MIN_ACCURACY_FOR_BEST = 80;

export interface Progress {
  day: string; // Local date of the last practice, YYYY-MM-DD
  seconds: number; // Practiced on that day
  streak: number; // Days in a row with practice, up to that day
  bestWpm: number;
}

export interface FinishedText {
  wpm: number;
  accuracy: number;
  chars: number;
  durationSec: number;
}

const EMPTY: Progress = { day: "", seconds: 0, streak: 0, bestWpm: 0 };

// Local calendar date; daysAgo goes through the calendar, so a 23- or 25-hour
// day (clock change) is still one day
function localDay(now: Date, daysAgo = 0): string {
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function read(): Progress {
  try {
    const saved = JSON.parse(getStorageItem(STORAGE_KEY) ?? "null");
    const count = (value: unknown) => (typeof value === "number" && value > 0 ? value : 0);
    if (typeof saved?.day !== "string") return EMPTY;
    return {
      day: saved.day,
      seconds: count(saved.seconds),
      streak: count(saved.streak),
      bestWpm: count(saved.bestWpm),
    };
  } catch {
    return EMPTY;
  }
}

/** Progress as of now: a new day starts at zero, a missed day ends the streak */
export function getProgress(now = new Date()): Progress {
  const saved = read();
  const today = localDay(now);
  if (saved.day === today) return saved;
  return {
    day: today,
    seconds: 0,
    streak: saved.day === localDay(now, 1) ? saved.streak : 0,
    bestWpm: saved.bestWpm,
  };
}

export const isGoalReached = (progress: Progress) => progress.seconds >= GOAL_SEC;

/** Add a finished text; tells whether it completed today's goal */
export function recordPractice(
  result: FinishedText,
  now = new Date()
): { progress: Progress; goalJustReached: boolean } {
  const before = getProgress(now);
  const practicedToday = before.seconds > 0;
  const seconds = Math.min(Math.max(result.durationSec, 1), result.chars * MAX_SEC_PER_CHAR);
  const countsForBest = result.chars >= MIN_CHARS_FOR_BEST && result.accuracy >= MIN_ACCURACY_FOR_BEST;
  const progress: Progress = {
    day: before.day,
    seconds: before.seconds + seconds,
    streak: practicedToday ? before.streak : before.streak + 1,
    bestWpm: countsForBest ? Math.max(before.bestWpm, Math.round(result.wpm)) : before.bestWpm,
  };
  setStorageItem(STORAGE_KEY, JSON.stringify(progress));
  return { progress, goalJustReached: !isGoalReached(before) && isGoalReached(progress) };
}
