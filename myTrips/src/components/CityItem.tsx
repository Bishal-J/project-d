import { X, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import type { MouseEvent } from "react";

import type { ICity } from "../types/cities";
import { formatDate } from "../utils/helpers";
import { useCities } from "../contexts/CitiesContext";

interface CityItemProps {
  city: ICity;
}

export default function CityItem({ city }: CityItemProps) {
  const { currentCity, deleteCity } = useCities();

  const { id, cityName, date, emoji, position } = city;
  const isActive = currentCity?.id === id;

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    deleteCity(String(id));
  }

  return (
    <li>
      <div
        className={`group relative flex items-center rounded-xl border transition-colors duration-200 ${
          isActive
            ? "city-card-active border-primary/20"
            : "border-border bg-card hover:border-primary/30 hover:bg-accent/40"
        }`}
      >
        <Link
          to={`${id}?lat=${position.lat}&lng=${position.lng}`}
          aria-current={isActive ? "page" : undefined}
          className="flex min-w-0 flex-1 items-center gap-3 py-3 pl-3.5 pr-1"
        >
          {/* Country flag */}
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background">
            <span
              className={`fi fi-${emoji.toLowerCase()}`}
              role="img"
              aria-label={`${cityName} flag`}
            />
          </span>

          {/* Destination details */}
          <div className="min-w-0 flex-1">
            <h3
              className={`truncate text-[13px] font-semibold tracking-tight ${
                isActive ? "text-primary" : "text-foreground"
              }`}
            >
              {cityName}
            </h3>

            <div className="mt-1 flex items-center gap-1.5">
              <MapPin
                size={11}
                strokeWidth={1.6}
                className="shrink-0 text-muted-foreground"
              />
              <time className="truncate text-[10px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                {formatDate(date)}
              </time>
            </div>
          </div>
        </Link>

        {/* Remove destination */}
        <button
          type="button"
          aria-label={`Remove ${cityName}`}
          title={`Remove ${cityName}`}
          onClick={handleClick}
          className="mr-2 flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-destructive focus-visible:text-destructive sm:opacity-0 sm:group-hover:opacity-100"
        >
          <X size={15} strokeWidth={1.6} />
        </button>
      </div>
    </li>
  );
}
