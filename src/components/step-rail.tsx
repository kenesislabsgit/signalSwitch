"use client";

import Link from "next/link";
import clsx from "clsx";

interface Step {
  label: string;
  href: string;
}

interface StepRailProps {
  steps: Step[];
  currentIndex: number;
}

export function StepRail({ steps, currentIndex }: StepRailProps) {
  return (
    <nav className="flex items-center gap-1" aria-label="Onboarding progress">
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <div key={step.label} className="flex items-center gap-1">
            {index > 0 ? (
              <div
                className={clsx(
                  "h-px w-8 transition-colors duration-300",
                  isCompleted ? "bg-[var(--teal)]" : "bg-[rgba(0,0,0,0.08)]"
                )}
              />
            ) : null}

            <Link
              href={isCompleted ? step.href : "#"}
              aria-current={isCurrent ? "step" : undefined}
              className={clsx(
                "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200",
                isCompleted && "text-[var(--teal)] hover:bg-black/5 cursor-pointer",
                isCurrent && "glass text-[var(--ink)] cursor-default",
                !isCompleted && !isCurrent && "text-[var(--muted)] cursor-default opacity-60"
              )}
              onClick={(e) => {
                if (!isCompleted) e.preventDefault();
              }}
            >
              <span
                className={clsx(
                  "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all duration-300",
                  isCompleted && "bg-[var(--teal)] text-white shadow-[0_0_12px_rgba(28,181,201,0.3)]",
                  isCurrent && "bg-[linear-gradient(180deg,#38bdf8,#0284c7)] text-white shadow-[0_0_16px_rgba(2,132,199,0.35)]",
                  !isCompleted && !isCurrent && "bg-black/5 text-[var(--muted)]"
                )}
              >
                {isCompleted ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  index + 1
                )}
              </span>
              <span className="hidden sm:inline">{step.label}</span>
            </Link>
          </div>
        );
      })}
    </nav>
  );
}
