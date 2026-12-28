import type { ICountry } from "../types/cities";

interface CountryItemProps {
  country: ICountry;
}

export default function CountryItem({ country }: CountryItemProps) {
  const { emoji, country: countryName } = country;

  return (
    <li className="group flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 transition-colors duration-200 hover:border-primary/30">
      {/* Country Flag */}
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-xl">
        {emoji}
      </span>

      {/* Country Name */}
      <span className="min-w-0 flex-1 truncate text-sm font-semibold tracking-tight text-foreground">
        {countryName}
      </span>

      {/* Country Stamp */}
      <span className="text-meta text-stamp transition-colors group-hover:text-primary">
        VISITED
      </span>
    </li>
  );
}
