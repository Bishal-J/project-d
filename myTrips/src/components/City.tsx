import { useNavigate, useParams } from "react-router-dom";
import { formatDate } from "../utils/helpers";
import Button from "./Button";

export default function City() {
  const navigate = useNavigate();
  const { id } = useParams();

  // TEMP DATA
  const currentCity = {
    cityName: "Lisbon",
    emoji: "🇵🇹",
    date: "2027-10-31T15:59:59.138Z",
    notes: "My favorite city so far!",
  };

  const { cityName, emoji, date, notes } = currentCity;

  return (
    <div className="space-y-8">
      <div>
        <h6 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          City name
        </h6>
        <h3 className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-foreground">
          <span className="text-3xl">{emoji}</span>
          {cityName}
        </h3>
      </div>

      <div>
        <h6 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          You went to {cityName} on
        </h6>
        <p className="text-sm font-medium text-foreground">
          {formatDate(date)}
        </p>
      </div>

      {notes && (
        <div>
          <h6 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Your notes
          </h6>
          <p className="text-sm leading-relaxed text-foreground">{notes}</p>
        </div>
      )}

      <div>
        <h6 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Learn more
        </h6>
        <a
          className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
          href={`https://en.wikipedia.org/wiki/${cityName}`}
          target="_blank"
          rel="noreferrer"
        >
          Check out {cityName} on Wikipedia &rarr;
        </a>
      </div>

      <div className="border-t border-border pt-6">
        <Button onClick={() => navigate("/app/cities")}>Back</Button>
      </div>
    </div>
  );
}
