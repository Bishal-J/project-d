import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, CalendarDays, MapPin } from "lucide-react";

import { convertToEmoji, formatDate } from "../utils/helpers";
import Button from "./Button";
import Loader from "./Loader";
import { useCities } from "../contexts/CitiesContext";

export default function City() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { isLoading, getCity, currentCity } = useCities();

  useEffect(() => {
    if (id) {
      getCity(id);
    }
  }, [id]);

  if (isLoading) return <Loader />;

  if (!currentCity) return null;

  return (
    <div className="space-y-8">
      <section>
        <span className="text-meta text-muted-foreground">Destination</span>

        <div className="mt-3 flex items-center gap-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-2xl">
            {convertToEmoji(currentCity.emoji)}
          </span>

          <h1 className="min-w-0 font-heading text-2xl font-semibold tracking-[-0.04em] text-foreground">
            {currentCity.cityName}
          </h1>
        </div>
      </section>

      {/* Visit Date */}
      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <CalendarDays size={16} strokeWidth={1.5} />

          <span className="text-meta">Visited on</span>
        </div>

        <p className="mt-3 pl-6 text-sm font-medium text-foreground">
          {formatDate(currentCity.date || "")}
        </p>
      </section>

      {/* Notes */}
      {currentCity.notes && (
        <section>
          <div className="mb-3 flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-stamp" />

            <h2 className="text-meta text-muted-foreground">Travel notes</h2>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <p className="whitespace-pre-wrap text-sm leading-7 text-foreground">
              {currentCity.notes}
            </p>
          </div>
        </section>
      )}

      {/* Learn More */}
      <section>
        <h2 className="mb-3 text-meta text-muted-foreground">
          Explore destination
        </h2>

        <a
          className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors duration-200 hover:border-primary/30 hover:bg-accent"
          href={`https://en.wikipedia.org/wiki/${encodeURIComponent(currentCity.cityName.replace(/ /g, "_"))}`}
          target="_blank"
          rel="noreferrer"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary">
              <MapPin size={17} strokeWidth={1.5} />
            </div>

            <div>
              <p className="text-sm font-medium text-foreground">
                {currentCity.cityName}
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                Read about this destination
              </p>
            </div>
          </div>

          <ExternalLink
            size={16}
            strokeWidth={1.5}
            className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
          />
        </a>
      </section>

      {/* Back */}
      <div className="border-t border-border pt-6">
        <Button onClick={() => navigate("/app/cities")}>
          <span className="inline-flex items-center gap-2">
            <ArrowLeft size={15} strokeWidth={1.5} />
            Back to cities
          </span>
        </Button>
      </div>
    </div>
  );
}
