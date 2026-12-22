import { PackageQuestionMark } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 w-full border-b border-zinc-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/20 ring-1 ring-inset ring-white/15">
            <PackageQuestionMark className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <div className="space-y-0.5">
            <h1 className="text-lg font-bold leading-none tracking-tight text-zinc-900">
              Kuiz
            </h1>
            <p className="text-xs font-medium text-zinc-500">
              Test your knowledge
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
