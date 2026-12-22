import { useEffect, useReducer } from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import Loader from "./components/Loader";
import ErrorEl from "./components/ErrorEl";
import StartScreen from "./components/StartScreen";

interface Question {
  question: string;
  options: string[];
  correctOption: number;
  points: number;
}

type StatusType = "loading" | "error" | "ready" | "active" | "finished";

interface AppState {
  questions: Question[];
  status: StatusType;
}
type AppAction =
  | { type: "dataReceived"; payload: Question[] }
  | { type: "dataFailed" };

const initialState: AppState = {
  questions: [],
  status: "loading",
};

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "dataReceived":
      return { ...state, questions: action.payload, status: "ready" };
    case "dataFailed":
      return { ...state, status: "error" };
    default:
      throw new Error("Action Unknown");
  }
}

function App() {
  const [{ status, questions }, dispatch] = useReducer(reducer, initialState);

  const numQuestions = questions?.length;

  useEffect(function () {
    fetch("http://localhost:8000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payload: data }))
      .catch((err: unknown) => dispatch({ type: "dataFailed" }));
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900 antialiased selection:bg-indigo-600 selection:text-white">
      <Header />
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8 sm:px-6 sm:py-12">
        <Main>
          {status === "loading" && <Loader />}
          {status === "error" && <ErrorEl />}
          {status === "ready" && <StartScreen numQuestions={numQuestions} />}
        </Main>
      </div>
    </div>
  );
}

export default App;
