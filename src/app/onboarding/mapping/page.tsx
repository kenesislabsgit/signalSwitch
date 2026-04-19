"use client";

import { useRouter } from "next/navigation";
import { AuthGate } from "@/components/auth-gate";
import { AppShell } from "@/components/app-shell";
import { PremiumCard } from "@/components/ui/card";
import { PremiumButton } from "@/components/ui/button";
import { FlowNav } from "@/components/flow-nav";
import { StepRail } from "@/components/step-rail";
import { crmHeaders } from "@/lib/mock/data";
import { useAppState } from "@/lib/state/app-state";

const ONBOARDING_STEPS = [
  { label: "Connect", href: "/onboarding/connect" },
  { label: "Mapping", href: "/onboarding/mapping" },
  { label: "Ingestion", href: "/onboarding/ingestion" }
];

export default function MappingPage() {
  const { state, dispatch, pushToast } = useAppState();
  const router = useRouter();

  return (
    <AuthGate>
      <AppShell
        title="Schema Mapping"
        subtitle="Map the CRM fields so mock signal logic feels grounded and believable."
        navBar={
          <FlowNav
            backHref="/onboarding/connect"
            backLabel="Connect"
            breadcrumbs={[
              { label: "Onboarding", href: "/onboarding/connect" },
              { label: "Schema Mapping" }
            ]}
            actions={<StepRail steps={ONBOARDING_STEPS} currentIndex={1} />}
          />
        }
      >
        <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <PremiumCard className="p-6 md:p-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="display text-3xl text-[var(--ink)]">Map the fields the agent needs</h3>
              <span className="badge badge-gold">Fuzzy pre-selected</span>
            </div>

            {/* Mapping table */}
            <div className="mt-6 overflow-hidden rounded-[24px] border border-[var(--panel-border)]">
              <table className="w-full border-collapse">
                <thead className="bg-[#f8fafc] text-left border-b border-[rgba(0,0,0,0.06)]">
                  <tr>
                    <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-[var(--muted)]">SwitchSignal input</th>
                    <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-[var(--muted)]">CRM field</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr className="border-b border-[rgba(0,0,0,0.06)]">
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-[var(--ink)]">Target company domain</p>
                      <p className="mt-1 text-sm text-[var(--body)]">Ties hiring and leadership events back to the account.</p>
                    </td>
                    <td className="px-5 py-4">
                      <select
                        className="inset w-full px-3 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[rgba(28,181,201,0.3)]"
                        value={state.onboarding.mapping.targetCompanyDomain}
                        onChange={(e) =>
                          dispatch({ type: "SET_MAPPING", payload: { key: "targetCompanyDomain", value: e.target.value } })
                        }
                      >
                        {crmHeaders.map((h) => <option key={h} value={h}>{h}</option>)}
                      </select>
                    </td>
                  </tr>
                  <tr className="border-b border-[rgba(0,0,0,0.06)]">
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-[var(--ink)]">Closed-lost stage</p>
                      <p className="mt-1 text-sm text-[var(--body)]">Builds the reactivation cohort from dormant accounts.</p>
                    </td>
                    <td className="px-5 py-4">
                      <select
                        className="inset w-full px-3 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[rgba(28,181,201,0.3)]"
                        value={state.onboarding.mapping.lostDealStage}
                        onChange={(e) =>
                          dispatch({ type: "SET_MAPPING", payload: { key: "lostDealStage", value: e.target.value } })
                        }
                      >
                        {crmHeaders.map((h) => <option key={h} value={h}>{h}</option>)}
                      </select>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <PremiumButton variant="ghost" onClick={() => router.push("/onboarding/connect")}>Back</PremiumButton>
              <PremiumButton
                onClick={() => {
                  dispatch({ type: "START_INGESTION" });
                  pushToast({ title: "Field mapping saved. Preparing sync.", tone: "success" });
                  router.push("/onboarding/ingestion");
                }}
              >
                Start ingestion →
              </PremiumButton>
            </div>
          </PremiumCard>

          <PremiumCard className="p-6">
            <p className="label-upper">Live interpretation</p>
            <h3 className="display mt-2 text-2xl text-[var(--ink)]">What the agent will understand</h3>
            <div className="mt-5 space-y-3 animate-stagger">
              <div className="inset p-4">
                <p className="label-upper">Domain field</p>
                <p className="mt-1.5 text-sm font-semibold text-[var(--ink)]">{state.onboarding.mapping.targetCompanyDomain}</p>
              </div>
              <div className="inset p-4">
                <p className="label-upper">Closed-lost field</p>
                <p className="mt-1.5 text-sm font-semibold text-[var(--ink)]">{state.onboarding.mapping.lostDealStage}</p>
              </div>
              <div className="rounded-[24px] bg-[linear-gradient(180deg,#38bdf8,#0284c7)] p-6 text-white shadow-[0_8px_32px_rgba(2,132,199,0.3)]">
                <p className="text-xs font-bold uppercase tracking-widest text-white/50">Mock result</p>
                <p className="mt-2 text-lg font-bold">1,240 dormant accounts ready</p>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  The next screen simulates ingestion and prepares the playbook builder.
                </p>
              </div>
            </div>
          </PremiumCard>
        </div>
      </AppShell>
    </AuthGate>
  );
}
