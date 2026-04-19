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
                  isCompleted ? "bg-[var(--teal)]" : "bg-white/28"
                )}
              />
            ) : null}

            <Link
              href={isCompleted ? step.href : "#"}
              aria-current={isCurrent ? "step" : undefined}
              className={clsx(
                "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-200",
                isCompleted && "text-[var(--teal)] hover:bg-white/18 cursor-pointer",
                isCurrent && "glass text-[var(--ink)] cursor-default",
                !isCompleted && !isCurrent && "text-[var(--muted)] cursor-default opacity-60"
              )}
              onClick={(e) => {
                if (!isCompleted) e.preventDefault();
              }}
            >
              <span
                className={clsx(
                  "flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold transition-all duration-300",
                  isCompleted && "bg-[var(--teal)] text-white shadow-[0_0_16px_rgba(28,181,201,0.4)]",
                  isCurrent && "bg-[linear-gradient(135deg,#11263b,#1cb5c9)] text-white shadow-[0_0_20px_rgba(28,181,201,0.35)]",
                  !isCompleted && !isCurrent && "bg-white/24 text-[var(--muted)]"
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
