import type { City } from "../types/cities";
import CityItem from "./CityItem";

interface CityListProps {
  cities: City[];
  isLoading: boolean;
}

export default function CityList({ cities, isLoading }: CityListProps) {
  console.log(cities);
  if (isLoading) return <p>Loading..</p>;

  if (!cities.length)
    return <p>Add your first city by clicking on a city on the map</p>;

  return (
    <ul>
      {cities.map((city) => (
        <CityItem key={city.id} city={city} />
      ))}
    </ul>
  );
}
