import type { Dispatch } from "react";
import type { Question } from "../types/question";
import Options from "./Options";
import type { AppAction } from "../App";

interface QuestionElProps {
  question: Question;
  answer: Question["correctOption"] | null;
  dispatch: Dispatch<AppAction>;
}

export default function QuestionEl({
  question,
  answer,
  dispatch,
}: QuestionElProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm sm:p-8">
      <h4 className="text-lg font-semibold leading-snug tracking-tight text-zinc-900 sm:text-xl">
        {question.question}
      </h4>

      <Options question={question} answer={answer} dispatch={dispatch} />
    </div>
  );
}
