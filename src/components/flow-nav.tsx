"use client";

import Link from "next/link";

interface FlowNavProps {
  backHref?: string;
  backLabel?: string;
  breadcrumbs?: { label: string; href?: string }[];
  actions?: React.ReactNode;
}

export function FlowNav({ backHref, backLabel, breadcrumbs, actions }: FlowNavProps) {
  return (
    <div className="glass flex items-center justify-between gap-4 px-5 py-3 mb-4">
      <div className="flex items-center gap-3">
        {backHref ? (
          <Link
            href={backHref}
            className="group inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-[var(--body)] transition-all duration-200 hover:bg-[rgba(255,255,255,0.06)] hover:text-[var(--ink)]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
            >
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {backLabel ?? "Back"}
          </Link>
        ) : null}

        {backHref && breadcrumbs?.length ? (
          <div className="h-4 w-px bg-[var(--panel-border)]" />
        ) : null}

        {breadcrumbs?.length ? (
          <nav className="flex items-center gap-1.5 text-sm" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.label} className="flex items-center gap-1.5">
                {index > 0 ? (
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="text-[var(--muted)]">
                    <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
                {crumb.href && index < breadcrumbs.length - 1 ? (
                  <Link href={crumb.href} className="text-[var(--muted)] transition-colors hover:text-[var(--teal)]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-[var(--ink)]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        ) : null}
      </div>

      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
    </div>
  );
}
