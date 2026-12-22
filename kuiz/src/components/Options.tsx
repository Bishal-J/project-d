import type { Dispatch } from "react";
import type { AppAction } from "../App";
import type { Question } from "../types/question";

interface OptionsProps {
  question: Question;
  answer: Question["correctOption"] | null;
  dispatch: Dispatch<AppAction>;
}

export default function Options({ question, answer, dispatch }: OptionsProps) {
  const hasAnswered = answer !== null;

  return (
    <div className="mt-6 flex flex-col gap-3">
      {question.options.map((option, index) => (
        <button
          key={option}
          onClick={() => dispatch({ type: "newAnswer", payload: index })}
          disabled={hasAnswered}
          className={`w-full rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:text-base ${
            answer === null
              ? "cursor-pointer border-zinc-200 bg-white text-zinc-800 hover:border-indigo-300 hover:bg-indigo-50/40 hover:text-indigo-950 active:scale-[0.99]"
              : "cursor-not-allowed"
          } ${index === answer ? "translate-x-2 shadow-sm" : ""} ${
            answer !== null
              ? index === question.correctOption
                ? "border-emerald-500 bg-emerald-50/80 text-emerald-950"
                : index === answer
                  ? "border-rose-300 bg-rose-50/80 text-rose-950"
                  : "border-zinc-200/70 bg-zinc-50/60 text-zinc-400"
              : ""
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
