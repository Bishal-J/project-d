import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { ICity } from "../types/cities";

const BASE_URl = "http://localhost:8000";

interface CitiesContextType {
  cities: ICity[];
  currentCity: ICity | null;
  isLoading: boolean;
  getCity: (id: string) => void;
}

interface CitiesProviderProps {
  children: ReactNode;
}

const CitiesContext = createContext<CitiesContextType | null>(null);

function CitiesProvider({ children }: CitiesProviderProps) {
  const [cities, setCities] = useState<ICity[]>([]);
  const [currentCity, setCurrentCity] = useState<ICity | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(function () {
    async function fetchCities() {
      try {
        setIsLoading(true);
        const res = await fetch(`${BASE_URl}/cities`);
        const data = await res.json();
        setCities(data);
      } catch {
        alert("There was an error loading data...");
      } finally {
        setIsLoading(false);
      }
    }
    fetchCities();
  }, []);

  async function getCity(id: string): Promise<void> {
    try {
      setIsLoading(true);
      const res = await fetch(`${BASE_URl}/cities/${id}`);
      const data = await res.json();
      setCurrentCity(data);
    } catch {
      alert("There was an error loading data...");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <CitiesContext.Provider value={{ cities, currentCity, isLoading, getCity }}>
      {children}
    </CitiesContext.Provider>
  );
}

function useCities() {
  const context = useContext(CitiesContext);

  if (!context) {
    throw new Error("useCities can be used only inside CitiesProvider");
  }

  return context;
}

export { CitiesProvider, useCities };
