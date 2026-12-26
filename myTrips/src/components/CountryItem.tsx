import type { ICountry } from "../types/cities";

interface CountryItemProps {
  country: ICountry;
}

export default function CountryItem({ country }: CountryItemProps) {
  const { emoji, country: countryName } = country;

  return (
    <li className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
      <span className="text-xl">{emoji}</span>

      <span className="flex-1 text-sm font-medium text-foreground">
        {countryName}
      </span>
    </li>
  );
}
