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
        <div className="my-4 h-px bg-[rgba(109,207,246,0.18)]" />
        <div className="rounded-2xl border border-[rgba(255,255,255,0.7)] bg-[rgba(255,255,255,0.6)] p-3.5 shadow-[inset_0_2px_4px_rgba(15,23,42,0.04)] backdrop-blur-md relative overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[var(--cyan)] to-[var(--teal)] opacity-60" />
          <p className="text-sm font-medium leading-relaxed text-[var(--ink)] pl-2">
            {draft.length > 180 ? draft.slice(0, 180) + "…" : draft}
          </p>
        </div>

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
