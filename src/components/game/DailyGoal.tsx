"use client";

import type { TranslationKeys } from "@/translations";
import { DAILY_GOAL_MINUTES, isGoalReached, type Progress } from "@/utils/progress";

interface DailyGoalProps {
  progress: Progress | null; // null until read from the browser after load
  translations: TranslationKeys;
}

/** Today's practice time against the daily goal, days in a row, best speed */
export const DailyGoal: React.FC<DailyGoalProps> = ({ progress, translations }) => {
  const reached = progress !== null && isGoalReached(progress);
  const minutes = progress ? Math.floor(progress.seconds / 60) : 0;
  const percent = progress ? Math.min(100, (progress.seconds / (DAILY_GOAL_MINUTES * 60)) * 100) : 0;
  const value = translations.goalProgress
    .replace("{done}", String(minutes))
    .replace("{goal}", String(DAILY_GOAL_MINUTES));

  return (
    // Invisible rather than absent before loading, so nothing below it moves
    <div
      data-testid="daily-goal"
      className={`mb-6 flex w-full max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-700 dark:text-gray-300 ${
        progress ? "" : "invisible"
      }`}
    >
      <div className="flex items-center gap-2">
        <span>{reached ? translations.goalReached : translations.goalToday}</span>
        <div
          role="progressbar"
          aria-label={translations.goalToday}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(percent)}
          aria-valuetext={value}
          className="h-2 w-28 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700"
        >
          <div
            className={`h-full rounded-full transition-[width] ${reached ? "bg-green-600 dark:bg-green-500" : "bg-indigo-600 dark:bg-indigo-400"}`}
            style={{ width: `${percent}%` }}
          />
        </div>
        <span data-testid="daily-goal-minutes" className="font-semibold tabular-nums">
          {value}
        </span>
      </div>
      <span>
        {translations.goalStreak}:{" "}
        <b data-testid="daily-goal-streak" className="tabular-nums">
          {progress?.streak ?? 0}
        </b>
      </span>
      <span>
        {translations.goalBestSpeed}:{" "}
        <b data-testid="daily-goal-best" className="tabular-nums">
          {progress?.bestWpm || "–"}
        </b>
      </span>
    </div>
  );
};
