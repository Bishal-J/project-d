import type { weather } from "../types/weather";
import { Day } from "./Day";

interface Props {
  weather: weather;
}

export default function Weather({ weather }: Props) {
  const {
    temperature_2m_max: max,
    temperature_2m_min: min,
    time: dates,
    weathercode: codes,
  } = weather;

  return (
    <section className="w-full">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700">
          Upcoming forecast
        </h3>

        <span className="text-xs text-slate-400">Next {dates.length} days</span>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {dates.map((date, i) => (
          <Day
            key={date}
            date={date}
            max={max.at(i) ?? 0}
            min={min.at(i) ?? 0}
            code={codes.at(i) ?? 0}
            isToday={i === 0}
          />
        ))}
      </ul>
    </section>
  );
}
