import { Loader2 } from "lucide-react";

export default function Loader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Loader2 className="h-6 w-6 animate-spin" strokeWidth={2} />
      </div>

      <p className="mt-4 text-sm font-semibold tracking-tight text-slate-900">
        Loading questions...
      </p>

      <p className="mt-1 text-xs text-slate-500">Preparing your quiz session</p>
    </div>
  );
}
