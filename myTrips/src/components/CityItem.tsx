import { X } from "lucide-react";
import { Link } from "react-router-dom";

import type { ICity } from "../types/cities";
import { formatDate } from "../utils/helpers";
import { useCities } from "../contexts/CitiesContext";
import type { MouseEvent } from "react";

interface CityItemProps {
  city: ICity;
}

export default function CityItem({ city }: CityItemProps) {
  const { currentCity, deleteCity } = useCities();

  const { id, cityName, date, emoji, position } = city;
  const isActive = currentCity?.id === id;

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    deleteCity(String(id));
  }

  return (
    <li>
      <div
        className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border transition-colors duration-200 ${
          isActive
            ? "border-primary/20 bg-accent shadow-floating"
            : "border-border bg-card hover:border-primary/30"
        }`}
      >
        {/* Active Indicator */}
        <div
          className={`absolute inset-y-0 left-0 w-0.75 ${
            isActive ? "bg-primary" : "bg-transparent"
          }`}
        />

        {/* City Link */}
        <Link
          to={`${id}?lat=${position.lat}&lng=${position.lng}`}
          className="flex min-w-0 flex-1 items-center gap-3 py-3.5 pl-4 pr-1"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-xl">
            {emoji}
          </span>

          <div className="min-w-0 flex-1">
            <h3
              className={`truncate text-sm font-semibold tracking-tight ${
                isActive ? "text-primary" : "text-foreground"
              }`}
            >
              {cityName}
            </h3>

            <time className="mt-1 block text-meta text-muted-foreground">
              {formatDate(date)}
            </time>
          </div>
        </Link>

        {/* Remove Button */}
        <button
          type="button"
          aria-label={`Remove ${cityName}`}
          onClick={handleClick}
          className="mr-3 flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground opacity-0 transition-all duration-200 hover:bg-secondary hover:text-destructive group-hover:opacity-100 focus-visible:opacity-100"
        >
          <X size={15} strokeWidth={1.5} />
        </button>
      </div>
    </li>
  );
}
