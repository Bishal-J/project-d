import { useQuiz } from "../contexts/QuizContext";

export default function Progress() {
  const { index, numQuestions, points, maxPossiblePoints, answer } = useQuiz();

  return (
    <header className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm sm:px-6">
      <progress
        max={numQuestions}
        value={index + Number(answer !== null)}
        className="h-2 w-full overflow-hidden rounded-full bg-slate-100 [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-indigo-600 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-indigo-600 [&::-webkit-progress-value]:transition-all [&::-webkit-progress-value]:duration-300"
      />

      <div className="flex items-center justify-between text-xs font-medium text-slate-500 sm:text-sm">
        <p>
          Question{" "}
          <span className="font-semibold text-slate-900">{index + 1}</span>/
          {numQuestions}
        </p>

        <p>
          <span className="font-semibold text-indigo-600">{points}</span>/
          {maxPossiblePoints} pts
        </p>
      </div>
    </header>
  );
}
