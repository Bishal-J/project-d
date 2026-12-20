import { useState } from "react";
import { Search, CloudSun, MapPin } from "lucide-react";
import { convertToFlag } from "./utils/helpers";
import Weather from "./components/Weather";
import type { weather } from "./types/weather";

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useState("");
  const [displayLocation, setDisplayLocation] = useState("");
  const [weather, setWeather] = useState<weather | null>(null);
  const [error, setError] = useState("");

  async function fetchWeather(e?: React.FormEvent) {
    e?.preventDefault();

    if (!location.trim() || isLoading) return;

    try {
      setIsLoading(true);
      setError("");

      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location.trim())}`,
      );

      if (!geoRes.ok) throw new Error("Unable to search location");

      const geoData = await geoRes.json();

      if (!geoData.results?.length) {
        throw new Error("Location not found. Try another city.");
      }

      const { latitude, longitude, timezone, name, country_code } =
        geoData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&timezone=${timezone}&daily=weathercode,temperature_2m_max,temperature_2m_min`,
      );

      if (!weatherRes.ok) throw new Error("Unable to fetch weather data");

      const weatherData = await weatherRes.json();

      setDisplayLocation(`${name} ${convertToFlag(country_code)}`);
      setWeather(weatherData.daily);
    } catch (err: unknown) {
      setWeather(null);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-svh bg-slate-50 px-4 py-6 text-slate-900 sm:px-8 lg:px-12">
      <div className="mx-auto flex min-h-[calc(100svh-3rem)] max-w-6xl flex-col">
        {/* Header and Search */}
        <header className="flex flex-col gap-6 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Branding */}
          <div className="flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
              <CloudSun size={25} strokeWidth={1.7} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">Weatheria</h1>
              <p className="text-xs text-slate-500">Weather, made simple.</p>
            </div>
          </div>

          {/* Search */}
          <div className="w-full sm:max-w-md">
            <form onSubmit={fetchWeather} className="flex gap-2">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Search a city..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !location.trim()}
                className="flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Search size={16} />
                <span className="hidden sm:inline">
                  {isLoading ? "Searching..." : "Search"}
                </span>
              </button>
            </form>

            {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
          </div>
        </header>

        {/* Main Content */}
        <div className="flex flex-1 flex-col justify-center py-6">
          {/* Location Information */}
          {weather && !isLoading && (
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Weather forecast
                </p>

                <div className="flex items-center gap-2">
                  <MapPin size={17} className="text-sky-600" />
                  <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {displayLocation}
                  </h2>
                </div>
              </div>

              <span className="hidden text-xs font-medium text-slate-400 sm:block">
                7-day forecast
              </span>
            </div>
          )}

          {/* Weather Results */}
          {weather && !isLoading && <Weather weather={weather} />}

          {/* Loading */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="size-8 animate-spin rounded-full border-[3px] border-slate-200 border-t-sky-500" />
              <p className="mt-4 text-sm text-slate-500">
                Fetching weather information...
              </p>
            </div>
          )}

          {/* Empty State */}
          {!weather && !isLoading && !error && (
            <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
              <div className="flex size-20 items-center justify-center rounded-3xl bg-sky-100/70 text-sky-500">
                <CloudSun size={42} strokeWidth={1.3} />
              </div>

              <h2 className="mt-6 text-xl font-semibold tracking-tight">
                What's the weather like?
              </h2>

              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
                Search for your city to see the upcoming weather forecast.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="flex items-center justify-between border-t border-slate-200 py-4">
          <p className="text-xs font-medium text-slate-400">WEATHERIA</p>
          <p className="text-xs text-slate-400">Built with love Bishal J.</p>
        </footer>
      </div>
    </main>
  );
}
