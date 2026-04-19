"use client";

import { useCallback, useEffect, useMemo } from "react";
import { AuthGate } from "@/components/auth-gate";
import { AppShell } from "@/components/app-shell";
import { PremiumCard } from "@/components/ui/card";
import { PremiumButton } from "@/components/ui/button";
import { FlowNav } from "@/components/flow-nav";
import { SlackPreview } from "@/components/slack-preview";
import { useAppState } from "@/lib/state/app-state";

export default function InboxPage() {
  const { state, dispatch, pushToast } = useAppState();
  const { leads, selectedId, filter } = state.inbox;

  const filteredLeads = useMemo(() => {
    if (filter === "all") return leads;
    if (filter === "actionable") return leads.filter((l) => l.score >= state.playbook.confidenceThreshold);
    return leads.filter((l) => l.status === filter);
  }, [leads, filter, state.playbook.confidenceThreshold]);

  const selectedLead = useMemo(
    () => filteredLeads.find((l) => l.id === selectedId) ?? filteredLeads[0] ?? null,
    [filteredLeads, selectedId]
  );

  const selectLead = useCallback(
    (id: string) => dispatch({ type: "SELECT_LEAD", payload: { id } }),
    [dispatch]
  );

  // Keyboard navigation
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (!filteredLeads.length) return;
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") return;

      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        const idx = filteredLeads.findIndex((l) => l.id === selectedLead?.id);
        const next = e.key === "ArrowUp" ? Math.max(0, idx - 1) : Math.min(filteredLeads.length - 1, idx + 1);
        selectLead(filteredLeads[next].id);
      }

      if (e.key === "a" && selectedLead) {
        dispatch({ type: "APPROVE_LEAD", payload: { id: selectedLead.id } });
        pushToast({ title: `${selectedLead.company} approved.`, tone: "success" });
      }

      if (e.key === "r" && selectedLead) {
        dispatch({ type: "REJECT_LEAD", payload: { id: selectedLead.id } });
        pushToast({ title: `${selectedLead.company} rejected.`, tone: "alert" });
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [dispatch, filteredLeads, pushToast, selectLead, selectedLead]);

  const filterTabs = [
    { key: "all", label: "All signals", count: leads.length },
    { key: "actionable", label: "Actionable", count: leads.filter((l) => l.score >= state.playbook.confidenceThreshold).length },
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
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                filter === tab.key
                  ? "bg-[linear-gradient(135deg,#11263b,rgba(28,181,201,0.86))] text-white shadow-[0_4px_20px_rgba(28,181,201,0.2)]"
                  : "inset text-[var(--body)] hover:bg-white/36"
              }`}
              onClick={() => dispatch({ type: "SET_FILTER", payload: { filter: tab.key as typeof filter } })}
            >
              {tab.label}
              <span className={`ml-2 rounded-lg px-1.5 py-0.5 text-[10px] font-bold ${
                filter === tab.key ? "bg-white/18 text-white/80" : "bg-white/36 text-[var(--muted)]"
              }`}>{tab.count}</span>
            </button>
          ))}

          <span className="ml-auto text-xs text-[var(--muted)]">
            ↑↓ Navigate · A Approve · R Reject
          </span>
        </div>

        {/* Empty state */}
        {filteredLeads.length === 0 ? (
          <PremiumCard glow="teal" className="flex flex-col items-center justify-center p-12 text-center">
            <div className="h-20 w-20 rounded-2xl bg-[rgba(28,181,201,0.12)] flex items-center justify-center">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
              </svg>
            </div>
            <h3 className="display mt-5 text-2xl text-[var(--ink)]">Your radar is active</h3>
            <p className="mt-2 max-w-sm text-sm text-[var(--body)]">
              No high-intent signals caught today. Monitoring {state.onboarding.ingestedAccounts.toLocaleString()} accounts.
            </p>
          </PremiumCard>
        ) : (
          <div className="grid gap-4 xl:grid-cols-[340px_1fr]">
            {/* Feed */}
            <div className="flex flex-col gap-2 max-h-[calc(100vh-18rem)] overflow-y-auto scroll-thin pr-1 animate-stagger">
              {filteredLeads.map((lead) => {
                const active = selectedLead?.id === lead.id;
                return (
                  <button
                    key={lead.id}
                    className={`group relative w-full rounded-2xl p-4 text-left transition-all duration-200 active:scale-[0.99] ${
                      active
                        ? "glass glass-strong shadow-glow-teal"
                        : "inset hover-lift"
                    }`}
                    onClick={() => selectLead(lead.id)}
                    aria-pressed={active}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[var(--ink)]">{lead.company}</p>
                        <p className="mt-1 text-xs text-[var(--muted)]">{lead.signalAge}</p>
                      </div>
                      <span className={`badge shrink-0 ${lead.score >= 90 ? "badge-fire" : lead.score >= 75 ? "badge-gold" : "badge-teal"}`}>
                        {lead.score}%
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--body)]">
                      {lead.rationale.slice(0, 100)}…
                    </p>
                    {lead.status !== "pending" ? (
                      <span className={`badge mt-2 ${lead.status === "approved" ? "badge-success" : "badge-fire"}`}>
                        {lead.status}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Detail view */}
            {selectedLead ? (
              <PremiumCard glow={selectedLead.score >= 90 ? "fire" : "teal"} className="p-5 md:p-6">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="display text-3xl text-[var(--ink)]">{selectedLead.company}</h3>
                    <p className="mt-2 text-sm text-[var(--body)]">
                      Incumbent: {selectedLead.incumbent} · {selectedLead.signalAge}
                    </p>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="relative flex h-16 w-16 items-center justify-center">
                      <svg className="absolute h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                        <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(200,210,224,0.3)" strokeWidth="5" />
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          fill="none"
                          stroke={selectedLead.score >= 90 ? "var(--fire)" : "var(--teal)"}
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray={`${selectedLead.score * 1.76} 999`}
                          style={{ filter: `drop-shadow(0 0 6px ${selectedLead.score >= 90 ? "rgba(255,92,124,0.45)" : "rgba(28,181,201,0.45)"})` }}
                        />
                      </svg>
                      <span className="text-lg font-bold text-[var(--ink)]">{selectedLead.score}</span>
                    </div>
                    <span className={`badge ${selectedLead.score >= 90 ? "badge-fire" : "badge-teal"}`}>
                      {selectedLead.score >= 90 ? "High" : "Medium"}
                    </span>
                  </div>
                </div>

                {/* Evidence timeline */}
                <div className="mt-5">
                  <p className="label-upper">Evidence timeline</p>
                  <div className="mt-3 space-y-0">
                    {selectedLead.evidence.map((ev, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <span className="dot bg-[var(--teal)]" />
                          {i < selectedLead.evidence.length - 1 ? (
                            <div className="my-1 w-px flex-1 bg-[rgba(28,181,201,0.2)]" />
                          ) : null}
                        </div>
                        <div className="pb-4">
                          <p className="text-xs font-semibold text-[var(--teal)]">{ev.date}</p>
                          <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]">{ev.event}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Agent rationale */}
                <div className="inset mt-2 border-l-2 border-[var(--cyan)] p-4">
                  <p className="label-upper">Agent rationale</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">{selectedLead.rationale}</p>
                </div>

                {/* Draft email */}
                <div className="mt-4">
                  <p className="label-upper">Drafted email</p>
                  <textarea
                    className="inset mt-2 min-h-[120px] w-full resize-y px-4 py-3 text-sm leading-relaxed text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[rgba(28,181,201,0.3)]"
                    value={selectedLead.draftEmail}
                    onChange={(e) =>
                      dispatch({ type: "UPDATE_DRAFT", payload: { id: selectedLead.id, draft: e.target.value } })
                    }
                  />
                </div>

                {/* Slack preview */}
                <div className="mt-4">
                  <SlackPreview
                    company={selectedLead.company}
                    score={selectedLead.score}
                    incumbent={selectedLead.incumbent}
                    draft={selectedLead.draftEmail}
                    delivered={selectedLead.slackDelivered}
                    onPushToCrm={() => {
                      dispatch({ type: "PUSH_TO_CRM", payload: { id: selectedLead.id } });
                      pushToast({ title: `${selectedLead.company} pushed to CRM.`, tone: "success" });
                    }}
                    onMarkFalsePositive={() => {
                      dispatch({ type: "REJECT_LEAD", payload: { id: selectedLead.id } });
                      pushToast({ title: `${selectedLead.company} marked false positive.`, tone: "alert" });
                    }}
                    onSendToSlack={() => {
                      dispatch({ type: "SEND_SLACK", payload: { id: selectedLead.id } });
                      pushToast({ title: `Slack alert sent for ${selectedLead.company}.`, tone: "success" });
                    }}
                  />
                </div>

                {/* Action bar */}
                <div className="mt-5 flex flex-wrap gap-3 border-t border-white/24 pt-5">
                  <PremiumButton
                    variant="danger"
                    onClick={() => {
                      dispatch({ type: "REJECT_LEAD", payload: { id: selectedLead.id } });
                      pushToast({ title: `${selectedLead.company} rejected.`, tone: "alert" });
                    }}
                  >
                    Reject signal
                  </PremiumButton>
                  <PremiumButton
                    onClick={() => {
                      dispatch({ type: "APPROVE_LEAD", payload: { id: selectedLead.id } });
                      pushToast({ title: `${selectedLead.company} approved & pushed to outreach.`, tone: "success" });
                    }}
                  >
                    Approve & push to outreach
                  </PremiumButton>
                </div>
              </PremiumCard>
            ) : null}
          </div>
        )}
      </AppShell>
    </AuthGate>
  );
}
