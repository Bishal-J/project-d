import { useCities } from "../contexts/CitiesContext";
import CityItem from "./CityItem";
import Loader from "./Loader";
import Message from "./Message";

export default function CityList() {
  const { cities, isLoading } = useCities();

  if (isLoading) return <Loader />;

  if (!cities.length) {
    return (
      <Message>
        Add your first city by clicking on a destination on the map.
      </Message>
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
