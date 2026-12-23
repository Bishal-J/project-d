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
      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold tabular-nums shadow-sm transition-colors duration-300 ${
        isLowTime
          ? "border-rose-200 bg-rose-50 text-rose-600"
          : "border-zinc-200/80 bg-white text-zinc-700"
      }`}
    >
      <TimerIcon
        className={`h-4 w-4 ${
          isLowTime ? "animate-pulse text-rose-600" : "text-indigo-600"
        }`}
        strokeWidth={2.25}
      />
      <span>
        {String(min).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </span>
    </div>
  );
}
