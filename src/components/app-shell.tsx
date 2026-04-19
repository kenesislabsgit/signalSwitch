"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import { useAppState } from "@/lib/state/app-state";
import { CursorGlow } from "./cursor-glow";
import { Inbox, LayoutTemplate, Link as LinkIcon, LogOut } from "lucide-react";

const navItems = [
  {
    href: "/inbox",
    label: "Signal Inbox",
    meta: "Review live opportunities",
    icon: <Inbox className="h-5 w-5" />
  },
  {
    href: "/playbook",
    label: "Playbook Studio",
    meta: "Tune signal recipes",
    icon: <LayoutTemplate className="h-5 w-5" />
  },
  {
    href: "/onboarding/connect",
    label: "Integrations",
    meta: "Connect and sync data",
    icon: <LinkIcon className="h-5 w-5" />
  }
];

export function AppShell({
  children,
  title,
  subtitle,
  navBar
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  navBar?: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { state, dispatch } = useAppState();

  return (
    <div className="h-[100dvh] overflow-hidden px-3 py-3 md:px-4 md:py-4 bg-[var(--bg-base)]" style={{ position: "relative", zIndex: 1 }}>
      <CursorGlow />
      <div className="grid h-full gap-4 xl:grid-cols-[280px_1fr]">

        {/* ─── Sidebar ─── */}
        <aside className="glass glass-strong animate-in relative flex flex-col p-5">
          {/* Ambient light spot */}
          <div className="pointer-events-none absolute -top-12 right-4 h-28 w-28 rounded-full bg-[rgba(56,189,248,0.2)] blur-[40px]" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-24 w-40 rounded-full bg-[rgba(244,63,94,0.1)] blur-[40px]" />

          <div className="relative flex h-full flex-col">
            {/* Brand */}
            <div className="px-2">
              <p className="label-upper">SwitchSignal</p>
              <h1 className="display mt-2 text-[1.6rem] leading-tight text-[var(--ink)]">
                Revenue switch<br />intelligence
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
                Catch stack migrations while they are still winnable.
              </p>
            </div>

            {/* Status card */}
            <div className="inset mt-5 p-4 rounded-[28px]">
              <p className="label-upper text-center mb-3">Workspace</p>
              <div className="flex items-center justify-center gap-2.5">
                <span
                  className="dot bg-[var(--success)]"
                  style={{ boxShadow: "0 0 10px rgba(16,185,129,0.4)" }}
                />
                <div>
                  <p className="text-sm font-semibold text-[var(--ink)]">
                    Live on {state.inbox.leads.length > 0 ? "500" : "0"} domains
                  </p>
                  <p className="text-xs text-[var(--muted)] text-center">Mock data mode</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="glass rounded-[20px] p-2.5 text-center">
                  <p className="text-xs text-[var(--muted)]">Leads</p>
                  <p className="mt-0.5 text-sm font-bold text-[var(--ink)]">{state.inbox.leads.length}</p>
                </div>
                <div className="glass rounded-[20px] p-2.5 text-center">
                  <p className="text-xs text-[var(--muted)]">Threshold</p>
                  <p className="mt-0.5 text-sm font-bold text-[var(--ink)]">{state.playbook.confidenceThreshold}%</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="mt-5 space-y-1 animate-stagger px-1" aria-label="Main navigation">
              {navItems.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "group flex items-center gap-3 rounded-full px-5 py-3 transition-all duration-200",
                      active
                        ? "text-white"
                        : "text-[var(--body)] hover:bg-black/[0.04] hover:text-[var(--ink)]"
                    )}
                    style={active ? {
                      background: "linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)",
                      boxShadow: "0 6px 12px rgba(2,132,199,0.2), inset 0 1px 0 rgba(255,255,255,0.4)",
                      border: "none"
                    } : undefined}
                  >
                    <span className={clsx("transition-colors", active ? "text-white/90" : "text-[var(--muted)] group-hover:text-[var(--teal)]")}>
                      {item.icon}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{item.label}</p>
                      <p className={clsx("text-xs leading-none mt-0.5", active ? "text-white/70" : "text-[var(--muted)]")}>{item.meta}</p>
                    </div>
                  </Link>
                );
              })}
            </nav>

            {/* User card */}
            <div className="glass mt-auto rounded-[28px] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="label-upper">Operator</p>
                  <p className="mt-1 truncate text-sm font-semibold text-[var(--ink)]">{state.auth.email}</p>
                </div>
                <button
                  className="btn-ghost"
                  onClick={() => {
                    dispatch({ type: "LOGOUT" });
                    router.replace("/login");
                  }}
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* ─── Main ─── */}
        <main className="flex min-h-0 flex-col gap-3">
          {navBar}

          {/* Page header */}
          <header className="glass glass-strong relative flex-shrink-0 overflow-hidden px-8 py-6">
            <div className="pointer-events-none absolute right-10 top-0 h-32 w-32 rounded-full bg-[rgba(56,189,248,0.15)] blur-[40px]" />
            <div className="relative flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="display text-[2.2rem] text-[var(--ink)]">{title}</h2>
                {subtitle ? <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--body)]">{subtitle}</p> : null}
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="badge badge-teal">Live routing</span>
                <span
                  className="badge bg-white shadow-sm"
                  style={{
                    color: "var(--body)",
                    border: "1px solid rgba(0,0,0,0.06)"
                  }}
                >
                  Demo
                </span>
              </div>
            </div>
          </header>

          {/* Page content */}
          <div className="flex-1 min-h-0 relative animate-in">{children}</div>
        </main>
      </div>
    </div>
  );
}
