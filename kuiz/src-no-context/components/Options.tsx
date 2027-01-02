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
          className={`w-full rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:text-base ${
            answer === null
              ? "cursor-pointer border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-900 active:scale-[0.99]"
              : "cursor-not-allowed"
          } ${index === answer ? "translate-x-1 shadow-sm" : ""} ${
            answer !== null
              ? index === question.correctOption
                ? "border-green-300 bg-green-50 text-green-800"
                : index === answer
                  ? "border-red-300 bg-red-50 text-red-800"
                  : "border-slate-200 bg-slate-50 text-slate-400"
              : ""
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
