import { MapPin } from "lucide-react";

interface MessageProps {
  children: React.ReactNode;
}

export default function Message({ children }: MessageProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-5 py-10 text-center">
      <div className="mb-4 flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
        <MapPin size={19} strokeWidth={1.5} />
      </div>

      <p className="max-w-57.5 text-sm leading-6 text-muted-foreground">
        {children}
      </p>
    </div>
  );
}
