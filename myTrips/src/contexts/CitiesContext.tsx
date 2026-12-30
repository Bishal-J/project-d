import {
  createContext,
  useContext,
  useEffect,
  useReducer,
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
  deleteCity: (id: string) => Promise<void>;
}

interface CitiesProviderProps {
  children: ReactNode;
}

const CitiesContext = createContext<CitiesContextType | null>(null);

interface AppState {
  cities: ICity[];
  isLoading: boolean;
  currentCity: ICity | null;
  error: string;
}

const initalState: AppState = {
  cities: [],
  isLoading: false,
  currentCity: null,
  error: "",
};

type AppAction =
  | {
      type: "loading";
    }
  | {
      type: "cities/loaded";
      payload: [];
    }
  | {
      type: "city/loaded";
      payload: ICity | null;
    }
  | {
      type: "cities/created";
      payload: ICity;
    }
  | {
      type: "cities/deleted";
      payload: string;
    }
  | {
      type: "rejected";
      payload: string;
    };

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "loading":
      return { ...state, isLoading: true };
    case "cities/loaded":
      return { ...state, isLoading: false, cities: action.payload };
    case "city/loaded":
      return { ...state, isLoading: false, currentCity: action.payload };
    case "cities/created":
      return {
        ...state,
        isLoading: false,
        cities: [...state.cities, action.payload],
      };
    case "cities/deleted":
      return {
        ...state,
        isLoading: false,
        cities: state.cities.filter(
          (city) => String(city?.id) !== action.payload,
        ),
      };
    case "rejected":
      return { ...state, isLoading: false, error: action.payload };
    default:
      throw new Error("Unkown action type");
  }
}

function CitiesProvider({ children }: CitiesProviderProps) {
  const [{ cities, isLoading, currentCity }, dispatch] = useReducer(
    reducer,
    initalState,
  );

  useEffect(function () {
    async function fetchCities() {
      try {
        dispatch({ type: "loading" });
        const res = await fetch(`${BASE_URl}/cities`);
        const data = await res.json();

        dispatch({ type: "cities/loaded", payload: data });
      } catch {
        dispatch({
          type: "rejected",
          payload: "There was an error loading data...",
        });
      }
    }
    fetchCities();
  }, []);

  async function getCity(id: string): Promise<void> {
    if (id === String(currentCity?.id)) return;
    console.log("Entered", id, currentCity?.id);
    try {
      dispatch({ type: "loading" });
      const res = await fetch(`${BASE_URl}/cities/${id}`);
      const data = await res.json();
      dispatch({ type: "city/loaded", payload: data });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error loading data...",
      });
    }
  }

  async function createCity(newCity: NewCity): Promise<void> {
    try {
      dispatch({ type: "loading" });
      const res = await fetch(`${BASE_URl}/cities`, {
        method: "POST",
        body: JSON.stringify(newCity),
        headers: {
          "Content-Type": "aplication/json",
        },
      });
      const data = await res.json();

      dispatch({ type: "cities/created", payload: data });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error creating city...",
      });
    }
  }

  async function deleteCity(id: string): Promise<void> {
    try {
      dispatch({ type: "loading" });
      await fetch(`${BASE_URl}/cities/${id}`, {
        method: "DELETE",
      });

      dispatch({ type: "cities/deleted", payload: id });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error loading data...",
      });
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
