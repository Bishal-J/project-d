import { useEffect, useReducer } from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import Loader from "./components/Loader";
import ErrorEl from "./components/ErrorEl";
import StartScreen from "./components/StartScreen";
import type { Question, StatusType } from "./types/question";
import QuestionEl from "./components/Question";

interface AppState {
  questions: Question[];
  status: StatusType;
  index: number;
  answer: null | number;
  points: number;
}

export type AppAction =
  | { type: "dataReceived"; payload: Question[] }
  | { type: "dataFailed" }
  | { type: "start" }
  | { type: "newAnswer"; payload: Question["correctOption"] };

const initialState: AppState = {
  questions: [],
  status: "loading",
  index: 0,
  answer: null,
  points: 0,
};

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "dataReceived":
      return { ...state, questions: action.payload, status: "ready" };
    case "dataFailed":
      return { ...state, status: "error" };
    case "start":
      return { ...state, status: "active" };
    case "newAnswer":
      const question = state.questions[state.index];

      return {
        ...state,
        answer: action.payload,
        points:
          action.payload === question.correctOption
            ? state.points + question.points
            : state.points,
      };
    default:
      throw new Error("Action Unknown");
  }
}

function App() {
  const [{ status, questions, index, answer }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  const numQuestions = questions?.length;

  useEffect(function () {
    fetch("http://localhost:8000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payload: data }))
      .catch(() => dispatch({ type: "dataFailed" }));
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900 antialiased selection:bg-indigo-600 selection:text-white">
      <Header />
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8 sm:px-6 sm:py-12">
        <Main>
          {status === "loading" && <Loader />}
          {status === "error" && <ErrorEl />}
          {status === "ready" && (
            <StartScreen
              numQuestions={numQuestions}
              onStart={() => dispatch({ type: "start" })}
            />
          )}
          {status === "active" && (
            <QuestionEl
              question={questions[index]}
              answer={answer}
              dispatch={dispatch}
            />
          )}
        </Main>
      </div>
    </div>
  );
}

export default App;
