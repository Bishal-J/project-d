export interface Question {
  question: string;
  options: string[];
  correctOption: number;
  points: number;
}

export type StatusType = "loading" | "error" | "ready" | "active" | "finished";
