import { useCities } from "../contexts/CitiesContext";
import type { ICountry } from "../types/cities";

import CountryItem from "./CountryItem";
import Loader from "./Loader";
import Message from "./Message";

export default function CountryList() {
  const { cities, isLoading } = useCities();

  if (isLoading) return <Loader />;

  if (!cities.length) {
    return (
      <Message>
        Your country collection will appear here as you explore new places.
      </Message>
    );
  }

  const countries = cities.reduce<ICountry[]>((arr, city) => {
    if (!arr.some((country) => country.country === city.country)) {
      return [...arr, { country: city.country, emoji: city.emoji }];
    }

    return arr;
  }, []);

  return (
    <div className="space-y-5">
      {/* Collection Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading text-base font-semibold tracking-tight text-foreground">
            Your countries
          </h2>

          <p className="mt-1 text-xs text-muted-foreground">
            Places you've explored
          </p>
        </div>

        <span className="country-stamp px-3 py-1.5 text-meta">
          {String(countries.length).padStart(2, "0")} COUNTRIES
        </span>
      </div>

      {/* Countries */}
      <ul className="space-y-3">
        {countries.map((country) => (
          <CountryItem key={country.country} country={country} />
        ))}
      </ul>
    </div>
  );
}
