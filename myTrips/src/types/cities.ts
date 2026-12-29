export interface IPosition {
  lat: number;
  lng: number;
}

export interface ICity {
  id: number;
  cityName: string;
  country: string;
  emoji: string;
  date: string; // ISO 8601 date string
  notes: string;
  position: IPosition;
}

export interface ICountry {
  emoji: string;
  country: string;
}

export interface ICitiesData {
  cities: ICity[];
}

export type NewCity = Omit<ICity, "id">;
