import { useEffect, useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, CalendarDays, NotebookPen } from "lucide-react";

import Button from "./Button";
import useUrlPosition from "../hooks/useUrlPosition";
import Message from "./Message";
import Loader from "./Loader";
import type { NewCity } from "../types/cities";
import { useCities } from "../contexts/CitiesContext";

const BASE_URL = `https://api.bigdatacloud.net/data/reverse-geocode-client`;

export default function Form() {
  const navigate = useNavigate();

  const [lat, lng] = useUrlPosition();
  const { createCity, isLoading } = useCities();

  const [isLoadingGeocoding, setIsLoadingGeocoding] = useState(false);
  const [geoCodingError, setGeoCodingError] = useState("");
  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [emoji, setEmoji] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!lat && !lng) return;
    async function fetchCityData() {
      try {
        setIsLoadingGeocoding(true);
        setGeoCodingError("");
        const res = await fetch(`${BASE_URL}?latitude=${lat}&longitude=${lng}`);
        const data = await res.json();

        if (!data?.countryCode)
          throw new Error(
            `That doesn't seem to be a city. Click somewhere else 😉`,
          );

        setCityName(data?.city || data?.locality || "");
        setCountry(data?.countryName);
        setEmoji(data?.countryCode);
      } catch (error: unknown) {
        if (error instanceof Error) {
          setGeoCodingError(error.message);
        } else {
          setGeoCodingError("An unexpected error occurred");
        }
      } finally {
        setIsLoadingGeocoding(false);
      }
    }
    fetchCityData();
  }, [lat, lng]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!cityName || !date) return;

    const newCity: NewCity = {
      cityName,
      country,
      date,
      notes,
      emoji,
      position: {
        lat,
        lng,
      },
    };

    await createCity(newCity).then(() => {
      navigate("/app/cities");
    });
  }

  if (isLoadingGeocoding) return <Loader />;

  if (!lat && !lng) {
    return <Message>Start by clicking somewhere on the map!</Message>;
  }

  if (geoCodingError) return <Message>{geoCodingError}</Message>;

  return (
    <form
      className={`flex flex-col gap-7 ${isLoading ? "opacity-30" : ""}`}
      onSubmit={handleSubmit}
    >
      <div>
        <span className="text-meta text-stamp">TRAVEL JOURNAL / NEW ENTRY</span>

        <h2 className="mt-3 font-heading text-xl font-semibold tracking-[-0.03em] text-foreground">
          Add a new city
        </h2>

        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          Keep a record of the places you've explored.
        </p>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="cityName"
          className="flex items-center gap-2 text-sm font-medium text-foreground"
        >
          <MapPin size={15} strokeWidth={1.5} className="text-primary" />
          City name
        </label>

        <input
          id="cityName"
          type="text"
          placeholder="e.g. Paris, Tokyo, Rome"
          onChange={(e) => setCityName(e.target.value)}
          value={cityName}
          className="h-11 w-full rounded-lg border border-input bg-card px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="country"
          className="block text-sm font-medium text-foreground"
        >
          Country
        </label>

        <input
          id="country"
          type="text"
          placeholder="e.g. France"
          onChange={(e) => setCountry(e.target.value)}
          value={country}
          className="h-11 w-full rounded-lg border border-input bg-card px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="date"
          className="flex items-center gap-2 text-sm font-medium text-foreground"
        >
          <CalendarDays size={15} strokeWidth={1.5} className="text-primary" />
          Date of visit
        </label>

        <input
          id="date"
          type="date"
          onChange={(e) => setDate(e.target.value)}
          value={date}
          className="h-11 w-full rounded-lg border border-input bg-card px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="notes"
          className="flex items-center gap-2 text-sm font-medium text-foreground"
        >
          <NotebookPen size={15} strokeWidth={1.5} className="text-primary" />
          Travel notes
          <span className="text-xs font-normal text-muted-foreground">
            (optional)
          </span>
        </label>

        <textarea
          id="notes"
          rows={4}
          placeholder="A memory, a favorite place, or something worth remembering..."
          onChange={(e) => setNotes(e.target.value)}
          value={notes}
          className="w-full resize-none rounded-lg border border-input bg-card px-3.5 py-3 text-sm leading-relaxed outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      <div className="flex items-center gap-3 border-t border-border pt-5">
        <Button variant="primary" type="submit" disabled={isLoading}>
          Add city
        </Button>

        <Button variant="ghost" onClick={() => navigate("/app/cities")}>
          <span className="inline-flex items-center gap-2">
            <ArrowLeft size={14} strokeWidth={1.5} />
            Back
          </span>
        </Button>
      </div>
    </form>
  );
}
