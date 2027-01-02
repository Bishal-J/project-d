import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  quizInitialState,
  quizReducer,
  type QuizAction,
  type QuizState,
} from "./QuizReducer";

interface QuizProviderProps {
  children: ReactNode;
}

type QuizContextType = QuizState & {
  numQuestions: number;
  maxPossiblePoints: number;
  dispatch: Dispatch<QuizAction>;
};

const QuizContext = createContext<QuizContextType | null>(null);

function QuizProvider({ children }: QuizProviderProps) {
  const [state, dispatch] = useReducer(quizReducer, quizInitialState);

  const numQuestions = state.questions?.length;
  const maxPossiblePoints = state.questions?.reduce(
    (prev, acc) => prev + acc.points,
    0,
  );

  return (
    <QuizContext.Provider
      value={{
        ...state,
        numQuestions,
        maxPossiblePoints,
        dispatch,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

function useQuiz() {
  const context = useContext(QuizContext);

  if (!context) {
    throw new Error("useQuiz needs to be used inside QuizProvider");
  }

  return context;
}

export { QuizProvider, useQuiz };
