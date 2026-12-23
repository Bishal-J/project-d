import { AlertCircle } from "lucide-react";

export default function ErrorEl() {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-white px-6 py-16 text-center shadow-sm"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
        <AlertCircle className="h-6 w-6" strokeWidth={2} />
      </div>

      <p className="mt-4 text-sm font-semibold tracking-tight text-slate-900">
        Something went wrong
      </p>

      <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
        We couldn&apos;t load the quiz questions. Please check your connection
        and try again.
      </p>
    </div>
  );
}
