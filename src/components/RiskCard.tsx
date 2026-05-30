import { AlertTriangle, ChevronRight } from "lucide-react";
import type { Risk } from "../types";

export function RiskCard({
  risk,
  active,
  onAction,
  secondaryAction,
  onSecondaryAction,
}: {
  risk: Risk;
  active?: boolean;
  onAction: () => void;
  secondaryAction?: string;
  onSecondaryAction?: () => void;
}) {
  return (
    <article
      className={`rounded-2xl border bg-white p-4 shadow-sm transition ${
        active ? "border-shuguang-red shadow-lift ring-2 ring-red-100" : "border-transparent"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-red-50 p-2 text-shuguang-red">
          <AlertTriangle size={18} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-bold leading-5 text-shuguang-ink">{risk.title}</h3>
            <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
              {risk.level}风险
            </span>
          </div>
          <p className="mt-1 text-xs leading-5 text-slate-500">{risk.detail}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={onAction}
              className="inline-flex h-9 items-center gap-1 rounded-full bg-shuguang-red px-3 text-xs font-semibold text-white shadow-lift"
            >
              {risk.action}
              <ChevronRight size={15} />
            </button>
            {secondaryAction ? (
              <button onClick={onSecondaryAction} className="h-9 rounded-full bg-slate-100 px-3 text-xs font-bold text-slate-700">
                {secondaryAction}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
