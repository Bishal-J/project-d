import { formatDay, getWeatherIcon } from "../utils/helpers";

interface DayProps {
  date: string;
  max: number;
  min: number;
  code: number;
  isToday: boolean;
}

export function Day({ date, max, min, code, isToday }: DayProps) {
  return (
    <li
      className={`group relative flex min-h-36 flex-col justify-between overflow-hidden rounded-2xl border p-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-4 ${
        isToday
          ? "border-sky-200 bg-sky-50 shadow-sm shadow-sky-100/50"
          : "border-slate-200/80 bg-white hover:border-sky-200"
      }`}
    >
      {/* Today Indicator */}
      {isToday && (
        <span className="absolute right-2 top-2 rounded-full bg-sky-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-sky-700">
          Today
        </span>
      )}

      {/* Day */}
      <p className="text-xs font-semibold text-slate-600 sm:text-sm">
        {formatDay(date)}
      </p>

      {/* Weather Icon */}
      <div className="flex flex-1 items-center justify-center py-3">
        <span
          className="text-3xl leading-none transition-transform duration-300 group-hover:scale-110 sm:text-4xl"
          role="img"
          aria-label="Weather condition"
        >
          {getWeatherIcon(code)}
        </span>
      </div>

      {/* Temperatures */}
      <div className="flex items-center justify-between gap-1">
        <span className="text-sm font-bold tabular-nums text-slate-900 sm:text-base">
          {Math.round(max)}°
        </span>

        <span className="text-xs font-medium tabular-nums text-slate-400 sm:text-sm">
          {Math.round(min)}°
        </span>
      </div>

      {/* Temperature Range */}
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-sky-400 transition-all duration-300"
          style={{
            width: `${Math.max(0, Math.min(100, ((max - min) / 20) * 100))}%`,
          }}
        />
      </div>
    </li>
  );
}
