"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthGate } from "@/components/auth-gate";
import { AppShell } from "@/components/app-shell";
import { PremiumCard } from "@/components/ui/card";
import { PremiumButton } from "@/components/ui/button";
import { FlowNav } from "@/components/flow-nav";
import { SlackPreview } from "@/components/slack-preview";
import { useAppState } from "@/lib/state/app-state";
import { Bot, Radar } from "lucide-react";
import type { LeadSignal } from "@/types";

type FilterKey = "all" | "new" | "approved" | "rejected";

export default function InboxPage() {
  const { state, dispatch, pushToast } = useAppState();
  const { leads, selectedLeadId } = state.inbox;
  const [filter, setFilter] = useState<FilterKey>("all");

  const filteredLeads = useMemo(() => {
    if (filter === "all") return leads;
    return leads.filter((l) => l.status === filter);
  }, [leads, filter]);

  const selectedLead = useMemo(
    () => filteredLeads.find((l) => l.id === selectedLeadId) ?? filteredLeads[0] ?? null,
    [filteredLeads, selectedLeadId]
  );

  const selectLead = useCallback(
    (id: string) => dispatch({ type: "SELECT_LEAD", payload: { id } }),
    [dispatch]
  );

  // Keyboard navigation
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (!filteredLeads.length || !selectedLead) return;
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT") return;

      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        const idx = filteredLeads.findIndex((l) => l.id === selectedLead.id);
        const next = e.key === "ArrowUp" ? Math.max(0, idx - 1) : Math.min(filteredLeads.length - 1, idx + 1);
        selectLead(filteredLeads[next].id);
      }

      if (e.key === "a") {
        dispatch({ type: "UPDATE_LEAD_STATUS", payload: { id: selectedLead.id, action: "approve" } });
        pushToast({ title: `${selectedLead.companyName} approved.`, tone: "success" });
      }

      if (e.key === "r") {
        dispatch({ type: "UPDATE_LEAD_STATUS", payload: { id: selectedLead.id, action: "reject" } });
        pushToast({ title: `${selectedLead.companyName} rejected.`, tone: "alert" });
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [dispatch, filteredLeads, pushToast, selectLead, selectedLead]);

  const filterTabs: { key: FilterKey; label: string; count: number }[] = [
    { key: "all", label: "All signals", count: leads.length },
    { key: "new", label: "New", count: leads.filter((l) => l.status === "new").length },
    { key: "approved", label: "Approved", count: leads.filter((l) => l.status === "approved").length },
    { key: "rejected", label: "Rejected", count: leads.filter((l) => l.status === "rejected").length }
  ];

  return (
    <AuthGate>
      <AppShell
        title="Signal Inbox"
        subtitle="Review AI-surfaced leads — rich context, editable outreach, and one-click CRM push."
        navBar={
          <FlowNav
            backHref="/playbook"
            backLabel="Playbook"
            breadcrumbs={[
              { label: "SwitchSignal" },
              { label: "Signal Inbox" }
            ]}
          />
        }
      >
        {/* Filters */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                filter === tab.key
                  ? "bg-[linear-gradient(180deg,#38bdf8,#0284c7)] text-white shadow-[0_4px_12px_rgba(2,132,199,0.25)]"
                  : "inset hover:bg-black/5 text-[var(--body)]"
              }`}
              onClick={() => setFilter(tab.key)}
            >
              {tab.label}
              <span
                className={`ml-2 inline-block rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  filter === tab.key ? "bg-white/20 text-white" : "bg-black/5 text-[var(--muted)]"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}

          {/* Inject signal */}
          <PremiumButton
            variant="ghost"
            className="ml-auto"
            onClick={() => {
              dispatch({ type: "INJECT_SIGNAL" });
              pushToast({ title: "New signal injected into the feed.", tone: "success" });
            }}
          >
            + Inject signal
          </PremiumButton>

          <span className="text-xs text-[var(--muted)]">↑↓ Navigate · A Approve · R Reject</span>
        </div>

        {/* Empty state */}
        {filteredLeads.length === 0 ? (
          <PremiumCard glow="teal" className="flex flex-col items-center justify-center p-12 text-center h-full">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[rgba(14,165,233,0.12)]">
              <Radar className="h-10 w-10 text-[var(--teal)] opacity-80" />
            </div>
            <h3 className="display mt-5 text-2xl text-[var(--ink)]">Your radar is active</h3>
            <p className="mt-2 max-w-sm text-sm text-[var(--body)]">
              No high-intent signals caught in this filter. Monitoring{" "}
              {state.onboarding.ingestedAccounts.toLocaleString()} accounts.
            </p>
          </PremiumCard>
        ) : (
          <div className="grid gap-4 xl:grid-cols-[340px_1fr] h-[calc(100%-3rem)] min-h-0">
            {/* Feed */}
            <div className="flex flex-col gap-2 overflow-y-auto scroll-thin pr-1 animate-stagger h-full">
              {filteredLeads.map((lead) => {
                const active = selectedLead?.id === lead.id;
                return (
                  <button
                    key={lead.id}
                    className={`group relative w-full rounded-[24px] p-4 text-left transition-all duration-200 active:scale-[0.995] ${
                      active ? "glass glass-strong shadow-glow-teal" : "inset hover-lift"
                    }`}
                    onClick={() => selectLead(lead.id)}
                    aria-pressed={active}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[var(--ink)]">{lead.companyName}</p>
                        <p className="mt-1 text-xs text-[var(--muted)]">{lead.capturedAtLabel}</p>
                      </div>
                      <span
                        className={`badge shrink-0 ${
                          lead.score >= 90 ? "badge-fire" : lead.score >= 75 ? "badge-gold" : "badge-teal"
                        }`}
                      >
                        {lead.score}%
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--body)]">
                      {lead.rationale.summary.slice(0, 100)}…
                    </p>
                    {lead.status !== "new" ? (
                      <span className={`badge mt-2 ${lead.status === "approved" ? "badge-success" : "badge-fire"}`}>
                        {lead.status}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Detail view */}
            {selectedLead ? <LeadDetail lead={selectedLead} /> : null}
          </div>
        )}
      </AppShell>
    </AuthGate>
  );
}

function LeadDetail({ lead }: { lead: LeadSignal }) {
  const { dispatch, pushToast } = useAppState();

  return (
    <PremiumCard glow={lead.score >= 90 ? "fire" : "teal"} className="p-5 md:p-6 overflow-y-auto scroll-thin h-full">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="display text-3xl text-[var(--ink)]">{lead.companyName}</h3>
          <p className="mt-2 text-sm text-[var(--body)]">
            {lead.incumbent} · {lead.industry} · {lead.employeeBand}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <a
              href={lead.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[var(--teal)] hover:underline"
            >
              Website →
            </a>
            <a
              href={lead.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[var(--teal)] hover:underline"
            >
              LinkedIn →
            </a>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="relative flex h-16 w-16 items-center justify-center">
            <svg className="absolute h-16 w-16 -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="5" />
              <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke={lead.score >= 90 ? "var(--fire)" : "var(--teal)"}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={`${lead.score * 1.76} 999`}
              />
            </svg>
            <span className="text-lg font-bold text-[var(--ink)]">{lead.score}</span>
          </div>
          <span className={`badge ${lead.score >= 90 ? "badge-fire" : "badge-teal"}`}>
            {lead.confidenceLabel}
          </span>
        </div>
      </div>

      {/* Evidence timeline */}
      <div className="mt-5">
        <p className="label-upper">Evidence timeline</p>
        <div className="mt-3">
          {lead.evidence.map((ev, i) => (
            <div key={ev.id} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span
                  className={`dot ${
                    ev.strength === "Confirmed"
                      ? "bg-[var(--teal)]"
                      : ev.strength === "Correlated"
                        ? "bg-[var(--gold)]"
                        : "bg-[var(--muted)]"
                  }`}
                />
                {i < lead.evidence.length - 1 ? <div className="my-1 w-px flex-1 bg-[rgba(0,0,0,0.08)]" /> : null}
              </div>
              <div className="pb-4">
                <p className="text-xs font-semibold text-[var(--teal)]">{ev.date}</p>
                <p className="mt-0.5 text-xs font-medium text-[var(--muted)]">
                  {ev.source} · {ev.signalType} · {ev.strength}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]">{ev.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Agent rationale */}
      <div className="mt-4 rounded-2xl border border-white/50 bg-[linear-gradient(175deg,rgba(248,250,255,0.85),rgba(236,243,255,0.65))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_8px_24px_rgba(109,207,246,0.08)] backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Bot className="h-[18px] w-[18px] text-[var(--cyan)]" />
          <p className="label-upper !mt-0 !text-[var(--cyan)]">Agent rationale</p>
        </div>
        <p className="mt-3 text-sm font-medium leading-relaxed text-[var(--ink)]">{lead.rationale.summary}</p>
        <ul className="mt-2 space-y-1 text-sm text-[var(--body)]">
          {lead.rationale.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--teal)]" />
              {h}
            </li>
          ))}
        </ul>
      </div>

      {/* Draft email */}
      <div className="mt-4">
        <p className="label-upper">Drafted email</p>
        <input
          className="inset mt-2 w-full px-5 py-3 text-sm font-semibold text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[rgba(14,165,233,0.4)] transition-shadow"
          value={lead.emailDraft.subject}
          onChange={(e) =>
            dispatch({ type: "UPDATE_EMAIL_SUBJECT", payload: { id: lead.id, subject: e.target.value } })
          }
          placeholder="Subject..."
        />
        <textarea
          className="inset mt-3 min-h-[140px] w-full resize-y px-5 py-4 text-sm leading-relaxed text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[rgba(14,165,233,0.4)] transition-shadow"
          value={lead.emailDraft.body}
          onChange={(e) =>
            dispatch({ type: "UPDATE_EMAIL_BODY", payload: { id: lead.id, body: e.target.value } })
          }
        />
      </div>

      {/* Slack preview */}
      <div className="mt-4">
        <SlackPreview
          company={lead.companyName}
          score={lead.score}
          incumbent={lead.incumbent}
          draft={lead.emailDraft.body}
          delivered={lead.slackDelivered}
          onPushToCrm={() => {
            dispatch({ type: "PUSH_LEAD_TO_CRM", payload: { id: lead.id } });
            pushToast({ title: `${lead.companyName} pushed to CRM.`, tone: "success" });
          }}
          onMarkFalsePositive={() => {
            dispatch({ type: "UPDATE_LEAD_STATUS", payload: { id: lead.id, action: "reject" } });
            pushToast({ title: `${lead.companyName} marked false positive.`, tone: "alert" });
          }}
          onSendToSlack={() => {
            dispatch({ type: "SEND_LEAD_TO_SLACK", payload: { id: lead.id } });
            pushToast({ title: `Slack alert sent for ${lead.companyName}.`, tone: "success" });
          }}
        />
      </div>

      {/* Action bar */}
      <div className="mt-5 flex flex-wrap gap-3 border-t border-[rgba(0,0,0,0.06)] pt-5">
        <PremiumButton
          variant="danger"
          onClick={() => {
            dispatch({ type: "UPDATE_LEAD_STATUS", payload: { id: lead.id, action: "reject" } });
            pushToast({ title: `${lead.companyName} rejected.`, tone: "alert" });
          }}
        >
          Reject signal
        </PremiumButton>
        <PremiumButton
          onClick={() => {
            dispatch({ type: "UPDATE_LEAD_STATUS", payload: { id: lead.id, action: "approve" } });
            pushToast({ title: `${lead.companyName} approved & pushed to outreach.`, tone: "success" });
          }}
        >
          Approve & push to outreach
        </PremiumButton>
      </div>
    </PremiumCard>
  );
}
