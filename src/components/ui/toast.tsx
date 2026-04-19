"use client";

import { useEffect } from "react";
import clsx from "clsx";
import { useAppState } from "@/lib/state/app-state";

export function ToastViewport() {
  const { state, dispatch } = useAppState();

  useEffect(() => {
    if (!state.ui.toasts.length) {
      return;
    }
    const timers = state.ui.toasts.map((toast) =>
      setTimeout(() => {
        dispatch({ type: "POP_TOAST", payload: { id: toast.id } });
      }, 3000)
    );

    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [dispatch, state.ui.toasts]);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex w-[340px] flex-col gap-2.5">
      {state.ui.toasts.map((toast) => (
        <div
          key={toast.id}
          style={{ animation: "slideRight 350ms cubic-bezier(0.16,1,0.3,1)" }}
          className={clsx(
            "glass glass-strong flex items-center gap-3 rounded-2xl px-4 py-3.5 text-sm font-medium text-[var(--ink)]",
            toast.tone === "success" && "shadow-glow-teal",
            toast.tone === "alert" && "shadow-glow-fire",
            toast.tone === "info" && "shadow-glass-strong"
          )}
        >
          <span
            className={clsx(
              "dot shrink-0",
              toast.tone === "success" && "bg-[var(--success)]",
              toast.tone === "alert" && "bg-[var(--fire)]",
              toast.tone === "info" && "bg-[var(--teal)]"
            )}
          />
          {toast.title}
        </div>
      ))}
    </div>
  );
}
