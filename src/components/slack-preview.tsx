interface SlackPreviewProps {
  company: string;
  score: number;
  incumbent: string;
  draft: string;
  delivered: boolean;
  onPushToCrm: () => void;
  onMarkFalsePositive: () => void;
  onSendToSlack: () => void;
}

export function SlackPreview({
  company,
  score,
  incumbent,
  draft,
  delivered,
  onPushToCrm,
  onMarkFalsePositive,
  onSendToSlack
}: SlackPreviewProps) {
  return (
    <div className="inset p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="label-upper">Slack preview</p>
        <span className={`badge ${delivered ? "badge-teal" : "badge-gold"}`}>
          {delivered ? "Sent" : "Draft"}
        </span>
      </div>

      <div className="mt-3 rounded-xl border border-white/32 bg-[linear-gradient(175deg,rgba(248,250,255,0.85),rgba(236,243,255,0.65))] p-4 text-sm shadow-[0_8px_24px_rgba(109,207,246,0.08)] backdrop-blur-sm">
        <p className="font-semibold text-[var(--ink)]">High Intent Alert: {company}</p>
        <p className="mt-1 text-xs text-[var(--muted)]">
          Confidence: {score}% · Incumbent: {incumbent}
        </p>
        <div className="my-3 h-px bg-[rgba(109,207,246,0.18)]" />
        <blockquote className="rounded-lg border-l-2 border-[var(--cyan)] bg-white/60 px-3 py-2.5 text-sm leading-relaxed text-[var(--ink)] backdrop-blur-sm">
          {draft.length > 180 ? draft.slice(0, 180) + "…" : draft}
        </blockquote>

        <div className="mt-3 flex flex-wrap gap-2">
          <button className="btn-secondary !px-3 !py-1.5 text-xs" onClick={onPushToCrm}>
            Push to CRM
          </button>
          <button className="btn-secondary !px-3 !py-1.5 text-xs" onClick={onSendToSlack}>
            {delivered ? "Resend" : "Send to Slack"}
          </button>
          <button
            className="btn-ghost !px-3 !py-1.5 text-xs !text-[var(--fire)]"
            onClick={onMarkFalsePositive}
          >
            False positive
          </button>
        </div>
      </div>
    </div>
  );
}
