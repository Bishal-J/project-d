import { Trophy } from "lucide-react";
import type { Dispatch } from "react";
import type { AppAction } from "../App";

interface FinishScreenProps {
  points: number;
  maxPossiblePoints: number;
  highscore: number;
  dispatch: Dispatch<AppAction>;
}

export default function FinishScreen({
  points,
  maxPossiblePoints,
  highscore,
  dispatch,
}: FinishScreenProps) {
  const percentage = (points / maxPossiblePoints) * 100;

  return (
    <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm sm:px-10 sm:py-16">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
        <Trophy className="h-7 w-7" strokeWidth={2} />
      </div>

      <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Quiz Completed
      </h2>

      <div className="mt-6 w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 px-6 py-6">
        <p className="text-4xl font-extrabold tracking-tight text-indigo-600 sm:text-5xl">
          {Math.ceil(percentage)}%
        </p>

        <p className="mt-2 text-sm font-medium text-slate-500">
          You scored{" "}
          <span className="font-semibold text-slate-900">{points}</span> out of{" "}
          <span className="font-semibold text-slate-900">
            {maxPossiblePoints}
          </span>{" "}
          points
        </p>
      </div>

      <p className="mt-4 inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-500">
        Highscore:
        <span className="ml-1 font-semibold text-slate-900">
          {highscore} Points
        </span>
      </p>

      <button
        onClick={() => dispatch({ type: "restart" })}
        className="mt-8 cursor-pointer rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.98]"
      >
        Restart Quiz
      </button>
    </div>
  );
}
