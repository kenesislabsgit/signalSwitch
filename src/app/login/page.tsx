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
      <div className="min-h-screen px-4 py-8 md:px-8 md:py-12" style={{ position: "relative", zIndex: 1 }}>
        <div className="grid min-h-[calc(100vh-6rem)] gap-8 lg:grid-cols-[1.2fr_480px] items-center">

          {/* Left — hero + live feed */}
          <div className="animate-in flex flex-col gap-8 relative px-4">
            <div>
              <p className="label-upper text-[var(--teal)]">SwitchSignal</p>
              <h1 className="display mt-3 max-w-2xl text-5xl text-[var(--ink)] md:text-6xl tracking-tight">
                Revenue signals that feel live, not staged.
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--body)]">
                A realistic mock command center for RevOps teams tracking migration intent, admin turnover, and buying windows.
              </p>
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              {/* Live feed */}
              <div className="glass p-6">
                <p className="label-upper ml-2">Live feed</p>
                <div className="mt-4 space-y-3 animate-stagger items-start">
                  {liveMoments.map((item) => (
                    <div key={item.text} className="inset flex gap-4 p-4 rounded-3xl">
                      <span
                        className="dot mt-2 shrink-0 bg-[var(--teal)]"
                        style={{ boxShadow: "0 0 12px rgba(14,165,233,0.4)" }}
                      />
                      <div>
                        <p className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--teal)]">{item.tag}</p>
                        <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--ink)]">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics */}
              <div className="glass flex flex-col p-6">
                <p className="label-upper ml-2">Demo metrics</p>
                <div className="mt-4 space-y-6 animate-stagger flex-1 flex flex-col justify-center px-4">
                  {[
                    { value: "31", label: "Qualified accounts in radar", color: "var(--ink)" },
                    { value: "7", label: "High-priority switch windows", color: "var(--fire)" },
                    { value: "94%", label: "Top agent confidence score", color: "var(--teal)" }
                  ].map((m) => (
                    <div key={m.label}>
                      <p className="text-4xl font-black tracking-tight" style={{ color: m.color }}>{m.value}</p>
                      <p className="mt-1 text-sm font-medium text-[var(--body)]">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right — sign in */}
          <div className="glass-strong flex items-center p-8 md:p-10 shadow-2xl">
            <div className="w-full">
              <p className="label-upper text-center">Demo sign in</p>
              <h2 className="display mt-3 text-center text-4xl text-[var(--ink)]">Open the<br />command center</h2>
              <p className="mt-4 text-center text-sm font-medium leading-relaxed text-[var(--body)] px-4">
                Everything is interactive — onboarding, signal review, Slack preview, CRM push, and live signal injection.
              </p>

              {/* Persona picker */}
              <div className="mt-8 flex flex-wrap justify-center gap-2">
                {personas.map((p, i) => {
                  const active = activePersona === i;
                  return (
                    <button
                      key={p.label}
                      className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all duration-200 ${
                        active ? "text-white" : "glass text-[var(--body)] hover:text-[var(--ink)] hover:-translate-y-0.5"
                      }`}
                      style={active ? {
                        background: "linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)",
                        boxShadow: "0 4px 12px rgba(2,132,199,0.25), inset 0 1px 0 rgba(255,255,255,0.4)"
                      } : undefined}
                      onClick={() => {
                        setActivePersona(i);
                        setEmail(p.email);
                      }}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>

              {/* Email input */}
              <div className="mt-8">
                <label className="ml-4 block text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-2" htmlFor="email">
                  Workspace email
                </label>
                <input
                  id="email"
                  className="inset w-full rounded-full px-6 py-4 text-sm font-semibold text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[rgba(14,165,233,0.4)] transition-shadow"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mt-8">
                <PremiumButton
                  className="w-full justify-center py-4 text-base shadow-[0_8px_24px_rgba(2,132,199,0.3)] hover:shadow-[0_12px_32px_rgba(2,132,199,0.4)]"
                  onClick={() => {
                    dispatch({ type: "LOGIN", payload: { email } });
                    pushToast({ title: "Workspace ready. Opening SwitchSignal.", tone: "success" });
                    router.push("/onboarding/connect");
                  }}
                >
                  Enter demo workspace
                </PremiumButton>
                <p className="mt-5 text-center text-[11px] font-semibold tracking-wide text-[var(--muted)]">
                  NO REAL AUTH. THIS IS A REALISTIC MOCK FLOW.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthGate>
  );
}
