import type { Question } from "../types/question";

interface ProgressProps {
  index: number;
  numQuestion: number;
  points: number;
  maxPossiblePoints: number;
  answer: Question["correctOption"] | null;
}

export default function Progress({
  index,
  numQuestion,
  points,
  maxPossiblePoints,
  answer,
}: ProgressProps) {
  return (
    <header className="flex flex-col gap-2.5 rounded-2xl border border-zinc-200/80 bg-white px-5 py-4 shadow-sm sm:px-6">
      <progress
        max={numQuestion}
        value={index + Number(answer !== null)}
        className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 [&::-moz-progress-bar]:bg-indigo-600 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-zinc-100 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-indigo-600 [&::-webkit-progress-value]:transition-all [&::-webkit-progress-value]:duration-300"
      />

      <div className="flex items-center justify-between text-xs font-medium text-zinc-500 sm:text-sm">
        <p>
          Question{" "}
          <span className="font-semibold text-zinc-900">{index + 1}</span>/
          {numQuestion}
        </p>

        <p>
          <span className="font-semibold text-indigo-600">{points}</span>/
          {maxPossiblePoints} pts
        </p>
      </div>
    </header>
  );
}
