"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthGate } from "@/components/auth-gate";
import { PremiumCard } from "@/components/ui/card";
import { PremiumButton } from "@/components/ui/button";
import { useAppState } from "@/lib/state/app-state";

const liveMoments = [
  { tag: "Switch intent", text: "Acme Corp surfaced a 95% switch-intent event 4 minutes ago." },
  { tag: "SDR ready", text: "Northstar AI moved from nurture to SDR-ready after new hiring evidence." },
  { tag: "Alert fired", text: "Mock Slack alert fired with editable email draft and CRM push controls." }
];

const personas = [
  { label: "RevOps Lead", email: "revops@switchsignal.ai" },
  { label: "SDR Manager", email: "sdr@switchsignal.ai" },
  { label: "Founder Demo", email: "founder@switchsignal.ai" }
];

export default function LoginPage() {
  const [email, setEmail] = useState("revops@switchsignal.ai");
  const [activePersona, setActivePersona] = useState(0);
  const router = useRouter();
  const { dispatch, pushToast } = useAppState();

  return (
    <AuthGate allowGuest>
      <div className="min-h-screen px-4 py-4 md:px-6 md:py-6">
        <div className="grid min-h-[calc(100vh-3rem)] gap-4 lg:grid-cols-[1.2fr_480px] items-center">

          {/* Left — hero + live feed */}
          <div className="animate-in flex flex-col gap-6">
            <div>
              <p className="label-upper">SwitchSignal</p>
              <h1 className="display mt-3 max-w-2xl text-5xl text-[var(--ink)] md:text-6xl">
                Revenue signals that feel live, not staged.
              </h1>
              <p className="mt-4 max-w-lg text-base leading-7 text-[var(--body)]">
                A realistic mock command center for RevOps teams tracking migration intent, admin turnover, and buying windows.
              </p>
            </div>

            <div className="grid gap-3 xl:grid-cols-2">
              {/* Live feed */}
              <PremiumCard glow="teal" className="p-5">
                <p className="label-upper">Live feed</p>
                <div className="mt-3 space-y-2.5 animate-stagger">
                  {liveMoments.map((item) => (
                    <div key={item.text} className="inset flex gap-3 p-3">
                      <span className="dot mt-1.5 shrink-0 bg-[var(--teal)]" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[var(--teal)]">{item.tag}</p>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </PremiumCard>

              {/* Metrics */}
              <PremiumCard className="p-5">
                <p className="label-upper">Demo metrics</p>
                <div className="mt-3 space-y-4 animate-stagger">
                  {[
                    { value: "31", label: "Qualified accounts in radar", color: "var(--ink)" },
                    { value: "7", label: "High-priority switch windows", color: "var(--fire)" },
                    { value: "94%", label: "Top agent confidence score", color: "var(--teal)" }
                  ].map((m) => (
                    <div key={m.label}>
                      <p className="text-3xl font-bold" style={{ color: m.color }}>{m.value}</p>
                      <p className="mt-0.5 text-sm text-[var(--body)]">{m.label}</p>
                    </div>
                  ))}
                </div>
              </PremiumCard>
            </div>
          </div>

          {/* Right — sign in */}
          <PremiumCard glow="teal" className="glass-strong flex items-center p-7 md:p-8">
            <div className="w-full">
              <p className="label-upper">Demo sign in</p>
              <h2 className="display mt-3 text-3xl text-[var(--ink)]">Open the command center</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--body)]">
                Everything is fully interactive with mock data — onboarding, signal review, Slack preview, CRM push, and live signal injection.
              </p>

              {/* Persona picker */}
              <div className="mt-5 flex flex-wrap gap-2">
                {personas.map((p, i) => (
                  <button
                    key={p.label}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                      activePersona === i
                        ? "bg-[linear-gradient(135deg,#11263b,rgba(28,181,201,0.88))] text-white shadow-[0_4px_20px_rgba(28,181,201,0.24)]"
                        : "inset text-[var(--body)] hover:bg-white/36"
                    }`}
                    onClick={() => {
                      setActivePersona(i);
                      setEmail(p.email);
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Email input */}
              <label className="mt-6 block text-sm font-semibold text-[var(--body)]" htmlFor="email">
                Workspace email
              </label>
              <input
                id="email"
                className="inset mt-2 w-full px-4 py-3 text-sm text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[rgba(28,181,201,0.35)]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <div className="mt-6">
                <PremiumButton
                  className="w-full justify-center"
                  onClick={() => {
                    dispatch({ type: "LOGIN", payload: { email } });
                    pushToast({ title: "Workspace ready. Opening SwitchSignal.", tone: "success" });
                    router.push("/onboarding/connect");
                  }}
                >
                  Enter demo workspace
                </PremiumButton>
                <p className="mt-3 text-xs text-[var(--muted)]">
                  No real auth. This is a realistic mock flow for presentation.
                </p>
              </div>
            </div>
          </PremiumCard>
        </div>
      </div>
    </AuthGate>
  );
}
