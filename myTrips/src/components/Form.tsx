// "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=0&longitude=0"

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

export default function Form() {
  const navigate = useNavigate();

  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState("");

  return (
    <form className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Add a new city
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Add a place to your travel journal.
        </p>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="cityName"
          className="block text-sm font-medium text-foreground"
        >
          City name
        </label>
        <input
          id="cityName"
          type="text"
          placeholder="Enter city name"
          onChange={(e) => setCityName(e.target.value)}
          value={cityName}
          className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="date"
          className="block text-sm font-medium text-foreground"
        >
          When did you visit {cityName || "this city"}?
        </label>
        <input
          id="date"
          type="date"
          onChange={(e) => setDate(e.target.value)}
          value={date}
          className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="notes"
          className="block text-sm font-medium text-foreground"
        >
          Notes
          <span className="ml-1 font-normal text-muted-foreground">
            (optional)
          </span>
        </label>
        <textarea
          id="notes"
          rows={4}
          placeholder="What made this trip special?"
          onChange={(e) => setNotes(e.target.value)}
          value={notes}
          className="w-full resize-none rounded-lg border border-input bg-card px-3 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      <div className="flex items-center gap-3 pt-2">
        <Button type="primary">Add city</Button>
        <Button type="ghost" onClick={() => navigate("/app/cities")}>
          Back
        </Button>
      </div>
    </form>
  );
}
