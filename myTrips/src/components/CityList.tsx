import type { ICity } from "../types/cities";
import CityItem from "./CityItem";
import Loader from "./Loader";
import Message from "./Message";

interface CityListProps {
  cities: ICity[];
  isLoading: boolean;
}

export default function CityList({ cities, isLoading }: CityListProps) {
  if (isLoading) return <Loader />;

  if (!cities.length) {
    return (
      <Message>Add your first city by clicking on a city on the map.</Message>
    );
  }

  return (
    <ul className="space-y-3">
      {cities.map((city) => (
        <CityItem key={city.id} city={city} />
      ))}
    </ul>
  );
}
