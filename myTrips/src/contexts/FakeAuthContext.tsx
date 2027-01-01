import { createContext, useContext, useReducer, type ReactNode } from "react";
import type { User } from "../types/users";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
}

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
}

type AppAction =
  | {
      type: "login";
      payload: User;
    }
  | { type: "logout" };

interface AuthProviderProps {
  children: ReactNode;
}

const initialState: AppState = {
  user: null,
  isAuthenticated: false,
};

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "login":
      return { ...state, user: action.payload, isAuthenticated: true };
    case "logout":
      return { ...state, user: null, isAuthenticated: false };
    default:
      throw new Error("Unknown Action");
  }
}

const FAKE_USER = {
  name: "Jack",
  email: "neila@example.com",
  password: "neilaExampleA122",
  avatar: "https://i.pravatar.cc/100?u=zz",
};

const AuthContext = createContext<AuthContextType | null>(null);

function AuthProvider({ children }: AuthProviderProps) {
  const [{ user, isAuthenticated }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  function login(email: string, password: string): void {
    if (email === FAKE_USER.email && password === FAKE_USER.password) {
      dispatch({ type: "login", payload: FAKE_USER });
    }
  }

  function logout(): void {
    dispatch({ type: "logout" });
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

export { AuthProvider, useAuth };
