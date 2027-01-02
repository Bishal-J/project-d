import { useEffect, type Dispatch } from "react";
import { Timer as TimerIcon } from "lucide-react";
import type { AppAction } from "../App";

interface TimerProps {
  dispatch: Dispatch<AppAction>;
  secondsRemaining: number;
}

export default function Timer({ dispatch, secondsRemaining }: TimerProps) {
  const min = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const isLowTime = secondsRemaining <= 30;

  useEffect(
    function () {
      const id = setInterval(function () {
        dispatch({ type: "tick" });
      }, 1000);

      return () => clearInterval(id);
    },
    [dispatch],
  );

  return (
    <div
      role="timer"
      aria-live="off"
      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold tabular-nums transition-colors duration-300 ${
        isLowTime
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-slate-200 bg-white text-slate-700"
      }`}
    >
      <TimerIcon
        className={`h-4 w-4 ${
          isLowTime ? "animate-pulse text-red-600" : "text-indigo-600"
        }`}
        strokeWidth={2}
      />

      <span>
        {String(min).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </span>
    </div>
  );
}
