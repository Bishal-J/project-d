import { ArrowRight, HelpCircle } from "lucide-react";

interface StartScreenProps {
  numQuestions?: number;
  onStart?: () => void;
}

export default function StartScreen({
  numQuestions,
  onStart,
}: StartScreenProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-zinc-200/80 bg-white px-6 py-14 text-center shadow-sm sm:px-10 sm:py-16">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 ring-1 ring-inset ring-indigo-600/15">
        <HelpCircle className="h-3.5 w-3.5" strokeWidth={2.25} />
        <span>{numQuestions ?? "X"} Questions</span>
      </div>

      <h2 className="mt-5 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
        Welcome to Kuiz
      </h2>

      <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base">
        Test your mastery with a quick set of multiple-choice questions. Ready
        when you are.
      </p>

      <button
        type="button"
        onClick={onStart}
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.98] cursor-pointer"
      >
        <span>Let&apos;s Start</span>
        <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
      </button>
    </div>
  );
}
