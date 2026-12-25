import type { ArticleStatus } from "./types";

const CONFIG: Record<
  ArticleStatus,
  { label: string; pill: string; dot: string; text: string }
> = {
  open: {
    label: "Registration Open",
    pill: "bg-green-50 border-green-200 text-green-700",
    dot: "bg-green-600 animate-pulse",
    text: "text-green-700",
  },
  almost: {
    label: "Almost Full",
    pill: "bg-amber-50 border-amber-300 text-amber-700",
    dot: "bg-amber-600",
    text: "text-amber-700",
  },
  closed: {
    label: "Registration Closed",
    pill: "bg-slate-100 border-slate-200 text-slate-500",
    dot: "bg-slate-400",
    text: "text-slate-500",
  },
  upcoming: {
    label: "Coming Soon",
    pill: "bg-purple-50 border-purple-200 text-purple-600",
    dot: "bg-purple-500",
    text: "text-purple-600",
  },
  completed: {
    label: "Completed",
    pill: "bg-slate-100 border-slate-200 text-slate-500",
    dot: "bg-slate-400",
    text: "text-slate-500",
  },
  today: {
    label: "Happening Today",
    pill: "bg-orange-50 border-orange-300 text-orange-700",
    dot: "bg-orange-500 animate-pulse",
    text: "text-orange-700",
  },
  cancelled: {
    label: "Cancelled",
    pill: "bg-red-50 border-red-200 text-red-700",
    dot: "bg-red-600",
    text: "text-red-700",
  },
  postponed: {
    label: "Postponed",
    pill: "bg-slate-100 border-slate-300 text-slate-600",
    dot: "bg-slate-500",
    text: "text-slate-600",
  },
};

interface Props {
  status: ArticleStatus;
  variant?: "pill" | "inline";
}

export default function ArticleStatusBadge({
  status,
  variant = "pill",
}: Props) {
  const { label, pill, dot, text } = CONFIG[status];

  if (variant === "inline") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${text}`}
      >
        <i className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
        {label}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 self-start rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${pill}`}
    >
      <i className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
      {label}
    </span>
  );
}
