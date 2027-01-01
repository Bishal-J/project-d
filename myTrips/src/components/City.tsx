import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  CalendarDays,
  MapPin,
  NotebookPen,
} from "lucide-react";

import { formatDate } from "../utils/helpers";
import Button from "./Button";
import Loader from "./Loader";
import { useCities } from "../contexts/CitiesContext";

export default function City() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { isLoading, getCity, currentCity } = useCities();

  useEffect(() => {
    if (id) getCity(id);
  }, [id, getCity]);

  if (isLoading) return <Loader />;

  if (!currentCity) return null;

  const wikipediaUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(
    currentCity.cityName.replace(/ /g, "_"),
  )}`;

  return (
    <div className="space-y-6">
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-card">
            <span
              className={`fi fi-${currentCity.emoji.toLowerCase()}`}
              role="img"
              aria-label={`${currentCity.country} flag`}
            />
          </div>

          <div className="min-w-0 flex-1">
            <span className="text-meta text-muted-foreground">DESTINATION</span>

            <h1 className="mt-1 truncate font-heading text-xl font-semibold leading-tight tracking-[-0.04em] text-foreground">
              {currentCity.cityName}
            </h1>

            <p className="mt-1 truncate text-xs text-muted-foreground">
              {currentCity.country}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3.5 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
              <CalendarDays size={16} strokeWidth={1.6} />
            </div>

            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground">Visited on</p>
              <p className="truncate text-sm font-semibold text-foreground">
                {formatDate(currentCity.date || "")}
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full bg-accent px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-primary">
            Visited
          </span>
        </div>
      </section>

      {currentCity.notes && (
        <section>
          <div className="mb-2.5 flex items-center gap-2">
            <NotebookPen size={14} strokeWidth={1.6} className="text-stamp" />
            <h2 className="text-meta text-muted-foreground">TRAVEL NOTES</h2>
          </div>

          <div className="rounded-lg border border-border bg-card px-4 py-3.5">
            <p className="whitespace-pre-wrap wrap-break-words text-[13px] leading-6 text-foreground">
              {currentCity.notes}
            </p>
          </div>
        </section>
      )}
      <section>
        <h2 className="mb-2.5 text-meta text-muted-foreground">EXPLORE</h2>

        <a
          href={wikipediaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-3 transition-colors hover:border-primary/30 hover:bg-accent"
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
            <MapPin size={17} strokeWidth={1.6} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              Discover {currentCity.cityName}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Learn more on Wikipedia
            </p>
          </div>

          <ExternalLink
            size={15}
            strokeWidth={1.6}
            className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
          />
        </a>
      </section>

      <div className="border-t border-border pt-4">
        <Button onClick={() => navigate("/app/cities")}>
          <span className="inline-flex items-center gap-2">
            <ArrowLeft size={14} strokeWidth={1.6} />
            Back to cities
          </span>
        </Button>
      </div>
    </div>
  );
}
