import { MapPin } from "lucide-react";

interface GetPositionButtonProps {
  onClick: () => void;
  isLoading: boolean;
}

export default function GetPositionButton({
  onClick,
  isLoading,
}: GetPositionButtonProps) {
  return (
    <div className="absolute bottom-6 left-6 z-1000">
      <button
        type="button"
        onClick={onClick}
        disabled={isLoading}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_4px_14px_rgba(15,118,110,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_6px_18px_rgba(15,118,110,0.3)] disabled:pointer-events-none disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Finding location...
          </>
        ) : (
          <>
            <MapPin size={17} strokeWidth={2} />
            Use my position
          </>
        )}
      </button>
    </div>
  );
}
