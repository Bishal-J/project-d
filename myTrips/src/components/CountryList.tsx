import { useCities } from "../contexts/CitiesContext";
import { type ICountry } from "../types/cities";
import CountryItem from "./CountryItem";
import Loader from "./Loader";
import Message from "./Message";

export default function CountryList() {
  const { cities, isLoading } = useCities();

  if (isLoading) return <Loader />;

  if (!cities.length) {
    return (
      <Message>Add your first city by clicking on a city on the map.</Message>
    );
  }

  const countries = cities.reduce<ICountry[]>((arr, city) => {
    if (!arr.some((country) => country.country === city.country)) {
      return [...arr, { country: city.country, emoji: city.emoji }];
    }
    return arr;
  }, []);

  return (
    <ul className="space-y-3">
      {countries.map((country) => (
        <CountryItem key={country.country} country={country} />
      ))}
    </ul>
  );
}
