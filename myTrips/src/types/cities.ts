export interface Position {
  lat: number;
  lng: number;
}

export interface City {
  id: number;
  cityName: string;
  country: string;
  emoji: string;
  date: string; // ISO 8601 date string
  notes: string;
  position: Position;
}

export interface CitiesData {
  cities: City[];
}
