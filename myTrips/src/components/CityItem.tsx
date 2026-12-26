import { X } from "lucide-react";
import type { City } from "../types/cities";
import { formatDate } from "../utils/helpers";

interface CityItemProps {
  city: City;
}

export default function CityItem({ city }: CityItemProps) {
  const { cityName, date, emoji } = city;

  return (
    <li className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
      <span className="text-xl">{emoji}</span>

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-medium text-foreground">
          {cityName}
        </h3>
        <time className="text-xs text-muted-foreground">
          {formatDate(date)}
        </time>
      </div>

      <button
        type="button"
        aria-label={`Remove ${cityName}`}
        className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <X size={15} />
      </button>
    </li>
  );
}
