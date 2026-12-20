import { Children } from "react";

interface BoxProps {
  boxTitle: string;
  boxSubTitle: string;
  children?: React.ReactNode;
}

export default function Box({ boxTitle, boxSubTitle, children }: BoxProps) {
  const hasChildren = Children.count(children) > 0;

  return (
    <section className="min-h-96 overflow-hidden rounded border border-white/10 bg-slate-900/60 shadow-xl shadow-black/20 backdrop-blur-sm transition-colors hover:border-white/15">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/2 px-5 py-4">
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-white">
            {boxTitle}
          </h2>

          <p className="mt-1 text-xs text-slate-300/90">{boxSubTitle}</p>
        </div>
      </div>

      <div className="min-h-80">
        {hasChildren ? (
          children
        ) : (
          <div className="flex min-h-80 items-center justify-center px-5 text-center">
            <p className="text-sm text-slate-400">
              Your tokens are over. Please come back to this site in 24 hours.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
