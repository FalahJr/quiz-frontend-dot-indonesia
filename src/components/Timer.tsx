import { formatTime } from "../utils/helpers";
import { TIMER_WARNING_THRESHOLD } from "../constants/config";
import clsx from "clsx";

interface TimerProps {
  timeRemaining: number;
}

export const Timer = ({ timeRemaining }: TimerProps) => {
  const isWarning = timeRemaining <= TIMER_WARNING_THRESHOLD;

  return (
    <div
      className={clsx(
        "flex items-center gap-3 px-5 py-3 rounded-2xl font-bold text-base md:text-lg transition-all duration-300 shadow-lg border-2",
        isWarning
          ? "bg-gradient-to-r from-red-100 to-rose-100 text-red-700 animate-pulse border-red-400"
          : "bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 border-emerald-400",
      )}
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>{formatTime(timeRemaining)}</span>
    </div>
  );
};
