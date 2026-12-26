import { X } from "lucide-react";
import type { City } from "../types/cities";
import { formatDate } from "../utils/helpers";

interface CityItemProps {
  city: City;
}

export default function CityItem({ city }: CityItemProps) {
  const { cityName, date, emoji } = city;
  return (
    <li>
      <span>{emoji}</span>
      <h3>{cityName}</h3>
      <time>{formatDate(date)}</time>
      <button>
        <X />
      </button>
    </li>
  );
}
