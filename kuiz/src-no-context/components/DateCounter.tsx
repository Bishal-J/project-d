import { useReducer, type ChangeEvent } from "react";

interface CounterState {
  count: number;
  step: number;
}

type CounterAction =
  | { type: "inc" }
  | { type: "dec" }
  | { type: "reset" }
  | { type: "setCount"; payload: number }
  | { type: "setStep"; payload: number };

const initialState = {
  count: 0,
  step: 1,
};

function reducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case "inc":
      return { ...state, count: state.count + state.step };
    case "dec":
      return { ...state, count: state.count - state.step };
    case "setCount":
      return { ...state, count: action.payload };
    case "setStep":
      return { ...state, step: action.payload };
    case "reset":
      return initialState;
  }
}

export default function DateCounter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const { count, step } = state;

  const handleDec = () => {
    dispatch({
      type: "dec",
    });
  };

  const handleInc = () => {
    dispatch({
      type: "inc",
    });
  };

  const handleDefineCount = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: "setCount",
      payload: Number(event.target.value),
    });
  };

  const handleDefineStep = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: "setStep",
      payload: Number(event.target.value),
    });
  };

  const handleReset = () => {
    dispatch({
      type: "reset",
    });
  };

  return (
    <div className="flex w-72 flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs">
      {/* Step Range Control */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs font-medium text-zinc-500">
          <label htmlFor="step-range">Step size</label>
          <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-zinc-800 tabular-nums">
            {step}
          </span>
        </div>
        <input
          id="step-range"
          type="range"
          min={1}
          max={10}
          value={step}
          onChange={handleDefineStep}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200 accent-zinc-900"
        />
      </div>

      {/* Main Counter Row */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleDec}
          aria-label="Decrease"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-lg font-medium text-zinc-700 transition hover:bg-zinc-100 active:scale-95"
        >
          −
        </button>

        <input
          type="number"
          inputMode="numeric"
          aria-label="Count value"
          value={count}
          onChange={handleDefineCount}
          className="h-10 w-full rounded-lg border border-zinc-200 bg-zinc-50/50 text-center text-xl font-semibold text-zinc-900 tabular-nums transition focus:border-zinc-900 focus:bg-white focus:outline-none"
        />

        <button
          type="button"
          onClick={handleInc}
          aria-label="Increase"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-lg font-medium text-white transition hover:bg-zinc-800 active:scale-95"
        >
          +
        </button>
      </div>

      {/* Reset Action */}
      <button
        type="button"
        onClick={handleReset}
        className="w-full rounded-lg border border-zinc-200 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 active:scale-[0.99]"
      >
        Reset
      </button>
    </div>
  );
}
