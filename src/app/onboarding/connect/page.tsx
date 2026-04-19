"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthGate } from "@/components/auth-gate";
import { AppShell } from "@/components/app-shell";
import { PremiumCard } from "@/components/ui/card";
import { PremiumButton } from "@/components/ui/button";
import { FlowNav } from "@/components/flow-nav";
import { StepRail } from "@/components/step-rail";
import { providerMeta } from "@/lib/mock/data";
import { useAppState } from "@/lib/state/app-state";
import type { CrmProvider } from "@/types";

const ONBOARDING_STEPS = [
  { label: "Connect", href: "/onboarding/connect" },
  { label: "Mapping", href: "/onboarding/mapping" },
  { label: "Ingestion", href: "/onboarding/ingestion" }
];

const providers: CrmProvider[] = ["Salesforce", "HubSpot"];

export default function ConnectPage() {
  const router = useRouter();
  const { dispatch, pushToast } = useAppState();
  const [selectedProvider, setSelectedProvider] = useState<CrmProvider | null>(null);
  const [oauthOpen, setOauthOpen] = useState(false);

  return (
    <AuthGate>
      <AppShell
        title="Integration Concierge"
        subtitle="Connect a CRM, preview the sync scope, and move directly into schema mapping."
        navBar={
          <FlowNav
            backHref="/login"
            backLabel="Login"
            breadcrumbs={[
              { label: "Onboarding", href: "/onboarding/connect" },
              { label: "Connect CRM" }
            ]}
            actions={<StepRail steps={ONBOARDING_STEPS} currentIndex={0} />}
          />
        }
      >
        <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <PremiumCard className="p-6 md:p-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="display text-3xl text-[var(--ink)]">
                  Choose the system to ingest
                </h3>
              </div>
              <span className="badge badge-teal">Mock OAuth</span>
            </div>

            <div className="mt-6 grid gap-3 animate-stagger">
              {providers.map((provider) => {
                const meta = providerMeta[provider];
                const active = selectedProvider === provider;
                return (
                  <button
                    key={provider}
                    className={`group relative overflow-hidden rounded-[24px] border p-5 text-left transition-all duration-250 active:scale-[0.995] ${
                      active
                        ? "border-[rgba(14,165,233,0.3)] bg-[linear-gradient(180deg,#38bdf8,#0284c7)] text-white shadow-[0_8px_32px_rgba(2,132,199,0.3)]"
                        : "inset hover-lift hover:bg-black/5"
                    }`}
                    onClick={() => {
                      setSelectedProvider(provider);
                      setOauthOpen(true);
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className={`label-upper ${active ? "!text-white/50" : ""}`}>Provider</p>
                        <p className="mt-1.5 text-xl font-bold">{provider}</p>
                        <p className={`mt-2 max-w-lg text-sm leading-relaxed ${active ? "text-white/70" : "text-[var(--body)]"}`}>
                          {meta.tagline}
                        </p>
                      </div>
                      <span className={`badge ${active ? "!bg-[rgba(255,255,255,0.12)] !text-white" : "badge-gold"}`}>
                        {meta.syncedAccounts}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-2 md:grid-cols-2">
                      <div className={`rounded-xl p-3 ${active ? "bg-white/10" : "bg-[rgba(0,0,0,0.04)]"}`}>
                        <p className={`text-xs font-semibold uppercase tracking-widest ${active ? "text-white/50" : "text-[var(--muted)]"}`}>Impact</p>
                        <p className="mt-1 text-sm font-semibold">{meta.closeRateLift}</p>
                      </div>
                      <div className={`rounded-xl p-3 ${active ? "bg-white/10" : "bg-[rgba(0,0,0,0.04)]"}`}>
                        <p className={`text-xs font-semibold uppercase tracking-widest ${active ? "text-white/50" : "text-[var(--muted)]"}`}>Security</p>
                        <p className="mt-1 text-sm leading-relaxed">{meta.securityNote}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </PremiumCard>

          <PremiumCard className="p-6">
            <p className="label-upper">Why this feels real</p>
            <h3 className="display mt-2 text-2xl text-[var(--ink)]">Believable operating context.</h3>
            <div className="mt-4 space-y-3 animate-stagger">
              {[
                "Closed-lost account ingestion volume changes by provider.",
                "Field mapping and sync counts flow into the next steps.",
                "The inbox reflects the chosen CRM and migration logic."
              ].map((item) => (
                <div key={item} className="inset p-4">
                  <p className="text-sm leading-relaxed text-[var(--ink)]">{item}</p>
                </div>
              ))}
            </div>
          </PremiumCard>
        </div>

        {/* OAuth modal */}
        {oauthOpen && selectedProvider ? (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-[rgba(240,244,248,0.4)] p-6 backdrop-blur-md">
            <PremiumCard glow="teal" className="glass-strong w-full max-w-lg p-7">
              <p className="label-upper">Secure connection</p>
              <h3 className="display mt-2 text-2xl text-[var(--ink)]">Authorize {selectedProvider}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--body)]">
                This simulated OAuth window mirrors the moment an admin grants SwitchSignal read-only access.
              </p>

              <div className="inset mt-5 p-4">
                <p className="text-sm font-semibold text-[var(--ink)]">{providerMeta[selectedProvider].securityNote}</p>
                <p className="mt-1.5 text-sm text-[var(--body)]">{providerMeta[selectedProvider].syncedAccounts}</p>
              </div>

              <div className="mt-5 flex justify-end gap-3">
                <PremiumButton variant="ghost" onClick={() => setOauthOpen(false)}>
                  Cancel
                </PremiumButton>
                <PremiumButton
                  onClick={() => {
                    dispatch({ type: "SET_CRM_PROVIDER", payload: { provider: selectedProvider } });
                    pushToast({ title: `${selectedProvider} connected. Sync preview loaded.`, tone: "success" });
                    setOauthOpen(false);
                    router.push("/onboarding/mapping");
                  }}
                >
                  Approve access
                </PremiumButton>
              </div>
            </PremiumCard>
          </div>
        ) : null}
      </AppShell>
    </AuthGate>
  );
}
