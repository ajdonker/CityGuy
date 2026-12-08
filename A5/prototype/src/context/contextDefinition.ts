import { createContext } from "react";

import type { AppData, Review, Report } from "../types";

export type NewReview = Omit<
  Review,
  "id" | "createdAt" | "userId" | "authorName"
>;

export type NewReport = Omit<Report, "id" | "createdAt" | "userId" | "status">;

export interface AppContextType {
  data: AppData;

  addReview: (review: NewReview) => Review;

  addReport: (report: NewReport) => Report;

  resetData: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);
