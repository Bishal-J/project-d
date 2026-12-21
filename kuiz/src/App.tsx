import { useEffect, useReducer } from "react";
import Header from "./components/Header";
import Main from "./components/Main";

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
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(function () {
    fetch("http://localhost:8000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payload: data }))
      .catch((err: unknown) => dispatch({ type: "dataFailed" }));
  }, []);

  return (
    <div>
      <Header />
      <Main>
        <p>1 / 15</p>
        <p>Question?</p>
      </Main>
    </div>
  );
}

export default App;
