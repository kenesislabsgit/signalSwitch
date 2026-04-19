"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthGate } from "@/components/auth-gate";
import { AppShell } from "@/components/app-shell";
import { PremiumCard } from "@/components/ui/card";
import { PremiumButton } from "@/components/ui/button";
import { FlowNav } from "@/components/flow-nav";
import { StepRail } from "@/components/step-rail";
import { useAppState } from "@/lib/state/app-state";

const ONBOARDING_STEPS = [
  { label: "Connect", href: "/onboarding/connect" },
  { label: "Mapping", href: "/onboarding/mapping" },
  { label: "Ingestion", href: "/onboarding/ingestion" }
];

const syncStages = [
  "Loading closed-lost accounts",
  "Matching domains to talent events",
  "Scoring switch-intent patterns",
  "Preparing playbook preview"
];

export default function IngestionPage() {
  const [progress, setProgress] = useState(12);
  const router = useRouter();
  const { state, dispatch } = useAppState();

  const complete = useMemo(
    () => progress >= 100 || state.onboarding.ingestionComplete,
    [progress, state.onboarding.ingestionComplete]
  );

  useEffect(() => {
    if (complete) {
      dispatch({ type: "COMPLETE_INGESTION" });
      return;
    }
    const timer = setTimeout(() => {
      setProgress((prev) => Math.min(100, prev + 11));
    }, 260);
    return () => clearTimeout(timer);
  }, [complete, dispatch, progress]);

  const stageIndex = Math.min(syncStages.length - 1, Math.floor(progress / 26));

  return (
    <AuthGate>
      <AppShell
        title="Ingestion Run"
        subtitle="Simulating the first CRM sync — building your target account radar."
        navBar={
          <FlowNav
            backHref="/onboarding/mapping"
            backLabel="Mapping"
            breadcrumbs={[
              { label: "Onboarding", href: "/onboarding/connect" },
              { label: "Ingestion" }
            ]}
            actions={<StepRail steps={ONBOARDING_STEPS} currentIndex={2} />}
          />
        }
      >
        <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
          <PremiumCard className="p-6 md:p-7">
            <h3 className="display text-3xl text-[var(--ink)]">Building your target account radar</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--body)]">
              Ingesting CRM context, correlating people and hiring events, and seeding the playbook builder.
            </p>

            {/* Progress bar */}
            <div className="mt-6 overflow-hidden rounded-full bg-white/28 p-1">
              <div
                className="h-2.5 rounded-full bg-[linear-gradient(90deg,#11263b,var(--teal))] transition-all duration-300 ease-out"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-sm">
              <p className="font-bold text-[var(--ink)]">{Math.min(progress, 100)}% complete</p>
              <p className="text-[var(--muted)]">{syncStages[stageIndex]}</p>
            </div>

            {/* Stage list */}
            <div className="mt-6 space-y-2 animate-stagger">
              {syncStages.map((stage, index) => (
                <div key={stage} className="inset flex items-center gap-3 p-3.5">
                  <span
                    className={`dot shrink-0 ${
                      index < stageIndex
                        ? "bg-[var(--teal)]"
                        : index === stageIndex
                          ? "bg-[var(--gold)] animate-breathe"
                          : "bg-[rgba(132,152,181,0.3)]"
                    }`}
                  />
                  <p className="text-sm text-[var(--ink)]">{stage}</p>
                  {index < stageIndex ? (
                    <svg width="14" height="14" viewBox="0 0 12 12" fill="none" className="ml-auto text-[var(--teal)]">
                      <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <PremiumButton variant="ghost" onClick={() => router.push("/onboarding/mapping")}>Back</PremiumButton>
              <PremiumButton disabled={!complete} onClick={() => router.push("/playbook")}>
                Continue to playbook →
              </PremiumButton>
            </div>
          </PremiumCard>

          <PremiumCard className="p-6">
            <p className="label-upper">Seeded outcome</p>
            <h3 className="display mt-2 text-2xl text-[var(--ink)]">What this mock sync unlocks</h3>
            <div className="mt-5 space-y-3 animate-stagger">
              {[
                { label: "Accounts monitored", value: state.onboarding.ingestedAccounts.toLocaleString(), color: "var(--ink)" },
                { label: "Initial matches", value: "7", color: "var(--fire)" },
                { label: "Average confidence", value: "89%", color: "var(--teal)" }
              ].map((m) => (
                <div key={m.label} className="inset p-4">
                  <p className="label-upper">{m.label}</p>
                  <p className="mt-1.5 text-3xl font-bold" style={{ color: m.color }}>{m.value}</p>
                </div>
              ))}
            </div>
          </PremiumCard>
        </div>
      </AppShell>
    </AuthGate>
  );
}
