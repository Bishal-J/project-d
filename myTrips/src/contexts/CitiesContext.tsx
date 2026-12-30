import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { ICity, NewCity } from "../types/cities";

const BASE_URl = "http://localhost:8000";

interface CitiesContextType {
  cities: ICity[];
  currentCity: ICity | null;
  isLoading: boolean;
  getCity: (id: string) => Promise<void>;
  createCity: (newCity: NewCity) => Promise<void>;
  deleteCity: (id: number) => Promise<void>;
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

  async function createCity(newCity: NewCity): Promise<void> {
    try {
      setIsLoading(true);
      const res = await fetch(`${BASE_URl}/cities`, {
        method: "POST",
        body: JSON.stringify(newCity),
        headers: {
          "Content-Type": "aplication/json",
        },
      });
      const data = await res.json();

      setCities((cities) => [...cities, data]);
    } catch {
      alert("There was an error creating city...");
    } finally {
      setIsLoading(false);
    }
  }

  async function deleteCity(id: number): Promise<void> {
    try {
      setIsLoading(true);
      await fetch(`${BASE_URl}/cities/${id}`, {
        method: "DELETE",
      });

      setCities((cities) => cities.filter((city) => city?.id !== id));
    } catch {
      alert("There was an error loading data...");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <CitiesContext.Provider
      value={{
        cities,
        currentCity,
        isLoading,
        getCity,
        createCity,
        deleteCity,
      }}
    >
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
