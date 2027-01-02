import { useEffect } from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import Loader from "./components/Loader";
import ErrorEl from "./components/ErrorEl";
import StartScreen from "./components/StartScreen";
import QuestionEl from "./components/Question";
import NextButton from "./components/NextButton";
import Progress from "./components/Progress";
import FinishScreen from "./components/FinishScreen";
import Timer from "./components/Timer";
import { useQuiz } from "./contexts/QuizContext";

function App() {
  const { status, dispatch } = useQuiz();

  useEffect(function () {
    fetch("http://localhost:8000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payload: data }))
      .catch(() => dispatch({ type: "dataFailed" }));
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-700">
      <Header />

      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <Main>
          {status === "loading" && <Loader />}
          {status === "error" && <ErrorEl />}
          {status === "ready" && <StartScreen />}

          {status === "active" && (
            <div className="flex flex-col gap-6 sm:gap-8">
              <Progress />
              <QuestionEl />

              <div className="flex items-center justify-between gap-4">
                <Timer />
                <NextButton />
              </div>
            </div>
          )}

          {status === "finished" && <FinishScreen />}
        </Main>
      </div>
    </div>
  );
}

export default App;
