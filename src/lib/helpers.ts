import type { InboxAction, LeadPriority, LeadSignal } from "@/types";

export function fuzzySelectHeader(
  headers: string[],
  target: "domain" | "stage"
): string {
  const ranked = headers
    .map((header) => ({
      header,
      score: computeMatchScore(header, target)
    }))
    .sort((a, b) => b.score - a.score);

  return ranked[0]?.header ?? headers[0] ?? "";
}

function computeMatchScore(header: string, target: "domain" | "stage"): number {
  const normalized = header.toLowerCase();
  const keywords =
    target === "domain"
      ? ["domain", "website", "url", "web"]
      : ["stage", "lost", "opportunity", "deal"];
  return keywords.reduce((acc, keyword) => acc + (normalized.includes(keyword) ? 2 : 0), 0);
}

export function confidenceHelperText(value: number): string {
  if (value >= 90) {
    return "90%+: Tightest lead set, strongest intent, fastest AE handoff.";
  }
  if (value >= 75) {
    return "75-89%: Balanced volume with enough signal depth for SDR review.";
  }
  return "50-74%: Larger radar, more false positives, more manual triage.";
}

export function scoreTone(score: number): "alert" | "warn" | "success" {
  if (score >= 90) {
    return "alert";
  }
  if (score >= 75) {
    return "warn";
  }
  return "success";
}

export function resolveInboxKey(key: string): InboxAction | "prev" | "next" | null {
  if (key === "ArrowUp") {
    return "prev";
  }
  if (key === "ArrowDown") {
    return "next";
  }
  if (key.toLowerCase() === "a") {
    return "approve";
  }
  if (key.toLowerCase() === "r") {
    return "reject";
  }
  return null;
}

export function priorityTone(priority: LeadPriority): string {
  if (priority === "P1") {
    return "bg-[rgba(193,75,58,0.12)] text-[var(--accent-fire)]";
  }
  if (priority === "P2") {
    return "bg-[rgba(180,123,58,0.12)] text-[var(--accent-bronze)]";
  }
  return "bg-[rgba(40,119,102,0.12)] text-[var(--accent-teal)]";
}

export function statusLabel(lead: LeadSignal): string {
  if (lead.status === "approved" && lead.crmPushed) {
    return "Approved and pushed";
  }
  if (lead.status === "approved") {
    return "Approved";
  }
  if (lead.status === "rejected") {
    return "False positive";
  }
  return "Needs review";
}

export function scoreRing(score: number): string {
  const color = score >= 90 ? "var(--accent-fire)" : score >= 75 ? "var(--accent-bronze)" : "var(--accent-teal)";
  return `conic-gradient(${color} ${score * 3.6}deg, rgba(148, 163, 184, 0.16) 0deg)`;
}
