import Options from "./Options";
import { useQuiz } from "../contexts/QuizContext";

export default function QuestionEl() {
  const { questions, index } = useQuiz();

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h4 className="text-lg font-semibold leading-snug tracking-tight text-slate-900 sm:text-xl">
        {questions[index].question}
      </h4>

      <Options />
    </div>
  );
}
