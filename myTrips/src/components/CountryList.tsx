import { type ICountry, type ICity } from "../types/cities";
import CountryItem from "./CountryItem";
import Loader from "./Loader";
import Message from "./Message";

interface CountryListProps {
  cities: ICity[];
  isLoading: boolean;
}

export default function CountryList({ cities, isLoading }: CountryListProps) {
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
