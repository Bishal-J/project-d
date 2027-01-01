import { Check } from "lucide-react";
import type { ICountry } from "../types/cities";

interface CountryItemProps {
  country: ICountry;
}

export default function CountryItem({ country }: CountryItemProps) {
  const { emoji, country: countryName } = country;

  return (
    <li className="group flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-200 hover:border-primary/30 hover:bg-accent/50">
      {/* Flag */}
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-background">
        <span
          className={`fi fi-${emoji.toLowerCase()} fis block`}
          style={{
            width: "24px",
            height: "20px",
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
      </span>

      {/* Country Details */}
      <div className="min-w-0 flex-1">
        <p className="truncate font-heading text-sm font-semibold tracking-tight text-foreground">
          {countryName}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Added to your travel journal
        </p>
      </div>

      {/* Visited Status */}
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/15 bg-accent px-2.5 py-1">
        <Check size={11} strokeWidth={2} className="text-primary" />
        <span className="text-[10px] font-medium uppercase tracking-wider text-primary">
          Visited
        </span>
      </span>
    </li>
  );
}
