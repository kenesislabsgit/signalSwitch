"use client";

import { createContext, useContext, useMemo, useReducer } from "react";
import { appReducer, initialState, type Action } from "@/lib/state/reducer";
import type { AppState, ToastItem } from "@/types";

interface AppStateContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  pushToast: (toast: Omit<ToastItem, "id">) => void;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const value = useMemo(
    () => ({
      state,
      dispatch,
      pushToast: (toast: Omit<ToastItem, "id">) => {
        dispatch({
          type: "PUSH_TOAST",
          payload: {
            ...toast,
            id: `${Date.now()}-${Math.random().toString(16).slice(2)}`
          }
        });
      }
    }),
    [state]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used inside AppProvider.");
  }
  return context;
}
