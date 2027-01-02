import type { Dispatch } from "react";
import type { AppAction } from "../App";
import type { Question } from "../types/question";

interface NextButtonProps {
  dispatch: Dispatch<AppAction>;
  answer: Question["correctOption"] | null;
  index: number;
  numQuestion: number;
}

export default function NextButton({
  dispatch,
  answer,
  index,
  numQuestion,
}: NextButtonProps) {
  if (answer === null) return null;

  if (index < numQuestion - 1)
    return (
      <button
        onClick={() => dispatch({ type: "nextQuestion" })}
        className="cursor-pointer rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.98]"
      >
        Next
      </button>
    );

  if (index === numQuestion - 1)
    return (
      <button
        onClick={() => dispatch({ type: "finish" })}
        className="cursor-pointer rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.98]"
      >
        Finished
      </button>
    );
}
