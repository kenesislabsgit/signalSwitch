"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import { useAppState } from "@/lib/state/app-state";

const navItems = [
  {
    href: "/inbox",
    label: "Signal Inbox",
    meta: "Review live opportunities",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3" /><path d="M3 12h6l2 3h2l2-3h6" />
      </svg>
    )
  },
  {
    href: "/playbook",
    label: "Playbook Studio",
    meta: "Tune signal recipes",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
      </svg>
    )
  },
  {
    href: "/onboarding/connect",
    label: "Integrations",
    meta: "Connect and sync data",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 7h3a5 5 0 010 10h-3" /><path d="M9 17H6a5 5 0 010-10h3" /><line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    )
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
    <div className="min-h-screen px-3 py-3 md:px-4 md:py-4">
      <div className="grid min-h-[calc(100vh-1.5rem)] gap-3 xl:grid-cols-[272px_1fr]">
        {/* ─── Sidebar ─── */}
        <aside className="glass glass-strong animate-in relative overflow-hidden rounded-2xl p-5">
          {/* Ambient light */}
          <div className="absolute -top-16 right-0 h-36 w-36 rounded-full bg-[rgba(109,207,246,0.16)] blur-[60px] pointer-events-none" />

          <div className="relative flex h-full flex-col">
            {/* Brand */}
            <div>
              <p className="label-upper">SwitchSignal</p>
              <h1 className="display mt-2 text-[1.7rem] text-[var(--ink)]">
                Revenue switch intelligence
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[var(--body)]">
                Catch stack migrations while they are still winnable.
              </p>
            </div>

            {/* Status card */}
            <div className="inset mt-5 p-4">
              <p className="label-upper">Workspace</p>
              <div className="mt-2.5 flex items-center gap-2.5">
                <span className="dot bg-[var(--teal)]" />
                <div>
                  <p className="text-sm font-semibold text-[var(--ink)]">Live on {state.inbox.leads.length > 0 ? "500" : "0"} domains</p>
                  <p className="text-xs text-[var(--muted)]">Mock data mode</p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white/28 p-2.5 backdrop-blur-sm">
                  <p className="text-xs text-[var(--muted)]">Leads</p>
                  <p className="mt-0.5 text-sm font-bold text-[var(--ink)]">{state.inbox.leads.length}</p>
                </div>
                <div className="rounded-lg bg-white/28 p-2.5 backdrop-blur-sm">
                  <p className="text-xs text-[var(--muted)]">Threshold</p>
                  <p className="mt-0.5 text-sm font-bold text-[var(--ink)]">{state.playbook.confidenceThreshold}%</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="mt-5 space-y-1.5 animate-stagger">
              {navItems.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "group flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200",
                      active
                        ? "bg-[linear-gradient(135deg,#11263b,rgba(28,181,201,0.88))] text-white shadow-[0_6px_28px_rgba(28,181,201,0.24)]"
                        : "text-[var(--body)] hover:bg-white/24 hover:text-[var(--ink)]"
                    )}
                  >
                    <span className={clsx("transition-colors", active ? "text-white/80" : "text-[var(--muted)] group-hover:text-[var(--teal)]")}>
                      {item.icon}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{item.label}</p>
                      <p className={clsx("text-xs", active ? "text-white/60" : "text-[var(--muted)]")}>{item.meta}</p>
                    </div>
                  </Link>
                );
              })}
            </nav>

            {/* User card */}
            <div className="glass mt-auto rounded-xl p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="label-upper">Operator</p>
                  <p className="mt-1.5 truncate text-sm font-semibold text-[var(--ink)]">{state.auth.email}</p>
                </div>
                <button
                  className="btn-ghost !px-2.5 !py-1.5 text-xs"
                  onClick={() => {
                    dispatch({ type: "LOGOUT" });
                    router.replace("/login");
                  }}
                >
                  Sign out
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* ─── Main ─── */}
        <main className="flex min-h-[80vh] flex-col gap-3">
          {/* Nav bar (back, breadcrumbs, steps) */}
          {navBar}

          {/* Page header */}
          <header className="glass glass-strong relative overflow-hidden rounded-2xl px-6 py-5">
            <div className="absolute right-8 top-0 h-24 w-24 rounded-full bg-[rgba(109,207,246,0.12)] blur-[50px] pointer-events-none" />
            <div className="relative flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="display text-[2rem] text-[var(--ink)]">{title}</h2>
                {subtitle ? <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--body)]">{subtitle}</p> : null}
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="badge badge-teal">Live routing</span>
                <span className="badge" style={{ background: "rgba(255,255,255,0.28)", color: "var(--ink)" }}>Demo</span>
              </div>
            </div>
          </header>

          {/* Page content */}
          <div className="flex-1 animate-in">{children}</div>
        </main>
      </div>
    </div>
  );
}
