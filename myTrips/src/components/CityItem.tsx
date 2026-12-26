import { X } from "lucide-react";
import type { ICity } from "../types/cities";
import { formatDate } from "../utils/helpers";
import { Link } from "react-router-dom";

interface CityItemProps {
  city: ICity;
}

export default function CityItem({ city }: CityItemProps) {
  const { id, cityName, date, emoji, position } = city;

  return (
    <li>
      <Link
        to={`${id}?lat=${position.lat}&lng=${position.lng}`}
        className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3"
      >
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
      </Link>
    </li>
  );
}
