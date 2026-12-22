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
    <div className="flex flex-col items-center rounded-2xl border border-zinc-200/80 bg-white px-6 py-14 text-center shadow-sm sm:px-10 sm:py-16">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-inset ring-indigo-600/15">
        <Trophy className="h-7 w-7" strokeWidth={2.25} />
      </div>

      <h2 className="mt-5 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
        Quiz Completed
      </h2>

      <div className="mt-6 w-full max-w-sm rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-6 py-5">
        <p className="text-4xl font-extrabold tracking-tight text-indigo-600 sm:text-5xl">
          {Math.ceil(percentage)}%
        </p>
        <p className="mt-2 text-sm font-medium text-zinc-600">
          You scored{" "}
          <span className="font-semibold text-zinc-900">{points}</span> out of{" "}
          <span className="font-semibold text-zinc-900">
            {maxPossiblePoints}
          </span>{" "}
          points
        </p>
      </div>

      <p className="mt-4 inline-flex items-center rounded-full bg-zinc-100 px-3.5 py-1 text-xs font-medium text-zinc-600">
        Highscore:{" "}
        <span className="ml-1 font-semibold text-zinc-900">
          {highscore} Points
        </span>
      </p>

      <button
        onClick={() => dispatch({ type: "restart" })}
        className="mt-8 cursor-pointer rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.98]"
      >
        Restart
      </button>
    </div>
  );
}
