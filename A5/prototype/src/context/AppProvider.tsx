import { useState, useRef } from "react";
import type { ReactNode } from "react";

import { AppContext } from "./contextDefinition";
import { createId } from "../utils/id";

import type { NewReview, NewReport } from "./contextDefinition";

import type { AppData, Review, Report } from "../types";

import { defaultAppData } from "../data/mockData";

import { loadData, saveData, resetPrototype } from "../services/storage";

const STORAGE_KEY = "app-data-v1";

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() =>
    loadData(STORAGE_KEY, defaultAppData),
  );

  const dataRef = useRef(data);

  function updateData(nextData: AppData) {
    saveData(STORAGE_KEY, nextData);
    dataRef.current = nextData;
    setData(nextData);
  }

  function addReview(input: NewReview): Review {
    const currentData = dataRef.current;

    const review: Review = {
      ...input,
      id: createId(),
      userId: currentData.user.id,
      authorName: currentData.user.name,
      createdAt: new Date().toISOString(),
    };

    updateData({
      ...currentData,
      reviews: [...currentData.reviews, review],
    });

    return review;
  }

  function addReport(input: NewReport): Report {
    const currentData = dataRef.current;

    const report: Report = {
      ...input,
      id: createId(),
      userId: currentData.user.id,
      status: "submitted",
      createdAt: new Date().toISOString(),
    };

    updateData({
      ...currentData,
      reports: [...currentData.reports, report],
    });

    return report;
  }

  function resetData() {
    resetPrototype();
    dataRef.current = defaultAppData;
    setData(defaultAppData);
  }

  return (
    <AppContext.Provider
      value={{
        data,
        addReview,
        addReport,
        resetData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
