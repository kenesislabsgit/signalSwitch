"use client";

import { AuthGate } from "@/components/auth-gate";
import { AppShell } from "@/components/app-shell";
import { PremiumCard } from "@/components/ui/card";
import { PremiumButton } from "@/components/ui/button";
import { FlowNav } from "@/components/flow-nav";
import { useAppState } from "@/lib/state/app-state";

const incumbentPlatforms = ["Salesforce", "HubSpot", "Marketo", "Outreach"];
const turnoverTriggers = ["CRM Administrator", "RevOps Manager", "Sales Ops Lead", "Head of Revenue Operations"];
const hiringKeywords = ["HubSpot Specialist", "Marketo migration", "Lead routing rebuild", "Attribution cleanup"];
const timingOptions = [14, 30, 60, 90];

const thresholdLabels: Record<number, string> = {
  50: "Widest net — higher lead volume, more noise.",
  60: "Balanced. Good for teams ramping on SwitchSignal.",
  70: "Moderate filter. Most signals are actionable.",
  80: "Tight filter. SDRs spend less time qualifying.",
  90: "Tightest lead set, strongest intent, fastest AE handoff."
};

function getThresholdLabel(v: number): string {
  const buckets = Object.keys(thresholdLabels).map(Number).sort((a, b) => b - a);
  for (const bucket of buckets) {
    if (v >= bucket) return `${v}%+: ${thresholdLabels[bucket]}`;
  }
  return `${v}%`;
}

export default function PlaybookPage() {
  const { state, dispatch, pushToast } = useAppState();
  const p = state.playbook;

  const handleToggle = (key: "turnoverTitles" | "hiringKeywords", value: string) => {
    const current = p[key] as string[];
    dispatch({
      type: "UPDATE_PLAYBOOK",
      payload: {
        key,
        value: current.includes(value) ? current.filter((x) => x !== value) : [...current, value]
      }
    });
  };

  return (
    <AuthGate>
      <AppShell
        title="Playbook Studio"
        subtitle="Configure the signal recipe, preview lead volume, and launch with believable operating logic."
        navBar={
          <FlowNav
            backHref="/inbox"
            backLabel="Inbox"
            breadcrumbs={[
              { label: "SwitchSignal" },
              { label: "Playbook Studio" }
            ]}
            actions={
              <div className="flex gap-2">
                <PremiumButton variant="secondary" onClick={() => pushToast({ title: "Draft saved.", tone: "info" })}>
                  Save draft
                </PremiumButton>
                <PremiumButton
                  onClick={() => {
                    dispatch({ type: "ACTIVATE_PLAYBOOK" });
                    pushToast({ title: "Playbook activated. Radar is live.", tone: "success" });
                  }}
                >
                  Activate radar
                </PremiumButton>
              </div>
            }
          />
        }
      >
        <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4">
            <PremiumCard className="p-6 md:p-7">
              <p className="label-upper">Signal recipe</p>
              <h3 className="display mt-2 text-3xl text-[var(--ink)]">Define the hunt without writing prompts</h3>

              <div className="mt-6 space-y-4">
                {/* Incumbent */}
                <div className="inset p-5">
                  <p className="label-upper">Incumbent platform</p>
                  <p className="mt-2 text-sm text-[var(--body)]">Track companies currently using:</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {incumbentPlatforms.map((plat) => {
                      const active = p.incumbentTools === plat;
                      return (
                        <button
                          key={plat}
                          className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                            active
                              ? "bg-[linear-gradient(135deg,#11263b,rgba(28,181,201,0.86))] text-white shadow-[0_4px_16px_rgba(28,181,201,0.2)]"
                              : "inset text-[var(--body)] hover:bg-white/40"
                          }`}
                          onClick={() =>
                            dispatch({ type: "UPDATE_PLAYBOOK", payload: { key: "incumbentTools", value: plat } })
                          }
                        >
                          {plat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Turnover */}
                <div className="inset p-5">
                  <p className="label-upper">Turnover trigger</p>
                  <p className="mt-2 text-sm text-[var(--body)]">Prioritize when an employee with the title:</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {turnoverTriggers.map((t) => {
                      const active = p.turnoverTitles.includes(t);
                      return (
                        <button
                          key={t}
                          className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                            active
                              ? "bg-[linear-gradient(135deg,#ff5c7c,#e8455e)] text-white shadow-[0_4px_16px_rgba(255,92,124,0.2)]"
                              : "inset text-[var(--body)] hover:bg-white/40"
                          }`}
                          onClick={() => handleToggle("turnoverTitles", t)}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Hiring */}
                <div className="inset p-5">
                  <p className="label-upper">Hiring trigger</p>
                  <p className="mt-2 text-sm text-[var(--body)]">Look for new roles containing:</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {hiringKeywords.map((k) => {
                      const active = p.hiringKeywords.includes(k);
                      return (
                        <button
                          key={k}
                          className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                            active
                              ? "bg-[linear-gradient(135deg,#eab841,#d4a120)] text-white shadow-[0_4px_16px_rgba(234,184,65,0.22)]"
                              : "inset text-[var(--body)] hover:bg-white/40"
                          }`}
                          onClick={() => handleToggle("hiringKeywords", k)}
                        >
                          {k}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timing */}
                <div className="inset flex flex-wrap items-center gap-4 p-5">
                  <div>
                    <p className="label-upper">Timing window</p>
                    <p className="mt-2 text-sm text-[var(--body)]">Events must occur within:</p>
                  </div>
                  <select
                    className="inset ml-auto px-3 py-2.5 text-sm font-semibold text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[rgba(28,181,201,0.3)]"
                    value={p.eventWindowDays}
                    onChange={(e) =>
                      dispatch({ type: "UPDATE_PLAYBOOK", payload: { key: "eventWindowDays", value: +e.target.value } })
                    }
                  >
                    {timingOptions.map((t) => <option key={t} value={t}>{t} days</option>)}
                  </select>
                </div>
              </div>
            </PremiumCard>
          </div>

          <div className="space-y-4">
            {/* Threshold */}
            <PremiumCard glow="teal" className="p-6">
              <p className="label-upper">Confidence threshold</p>
              <div className="mt-4 flex items-end justify-between gap-3">
                <p className="text-5xl font-bold text-[var(--teal)]">{p.confidenceThreshold}%</p>
                <span className="badge badge-teal">{p.isActive ? "Active" : "Draft"}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--body)]">
                {getThresholdLabel(p.confidenceThreshold)}
              </p>
              <input
                type="range"
                min={50}
                max={95}
                step={5}
                value={p.confidenceThreshold}
                onChange={(e) =>
                  dispatch({ type: "UPDATE_PLAYBOOK", payload: { key: "confidenceThreshold", value: +e.target.value } })
                }
                className="mt-4 w-full"
              />
            </PremiumCard>

            {/* Output */}
            <PremiumCard className="p-6">
              <p className="label-upper">Predicted output</p>
              <h3 className="display mt-2 text-2xl text-[var(--ink)]">What this playbook should surface</h3>
              <div className="mt-5 space-y-3 animate-stagger">
                {[
                  { label: "High-priority leads", value: "7", color: "var(--fire)" },
                  { label: "Average ACV", value: "$69k", color: "var(--ink)" },
                  { label: "Median review time", value: "4 min", color: "var(--teal)" }
                ].map((m) => (
                  <div key={m.label} className="inset p-4">
                    <p className="label-upper">{m.label}</p>
                    <p className="mt-1.5 text-3xl font-bold" style={{ color: m.color }}>{m.value}</p>
                  </div>
                ))}
              </div>
            </PremiumCard>

            {/* Summary */}
            <div className="rounded-2xl bg-[linear-gradient(135deg,#11263b,rgba(28,181,201,0.86))] p-5 text-white shadow-[0_8px_32px_rgba(28,181,201,0.2)]">
              <p className="text-xs font-bold uppercase tracking-widest text-white/50">Live recipe summary</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Track {p.incumbentTools || "—"} accounts where a {p.turnoverTitles[0] || "—"} exits and a role
                mentioning {p.hiringKeywords[0] || "—"} appears inside {p.eventWindowDays} days.
              </p>
            </div>
          </div>
        </div>
      </AppShell>
    </AuthGate>
  );
}
