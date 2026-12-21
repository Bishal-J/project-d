import { PackageQuestionMark } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full border-b border-zinc-200 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/20">
            <PackageQuestionMark className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-900">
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
