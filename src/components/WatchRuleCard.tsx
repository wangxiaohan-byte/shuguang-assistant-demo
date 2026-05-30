import { ChevronRight } from "lucide-react";
import type { WatchRule } from "../types";

export function WatchRuleCard({
  rule,
  balanceText,
  supportDaysText,
  onPrimary,
  onSecondary,
  onToggle,
}: {
  rule: WatchRule;
  balanceText?: string;
  supportDaysText?: string;
  onPrimary: () => void;
  onSecondary: () => void;
  onToggle: () => void;
}) {
  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-black text-shuguang-ink">{rule.title}</h3>
          <p className="mt-1 text-xs text-slate-500">当前设置：{rule.currentSetting}</p>
        </div>
        <button onClick={onToggle} className={`shrink-0 rounded-full px-2 py-1 text-[11px] font-black ${rule.enabled ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
          {rule.enabled ? "已开启" : "已关闭"}
        </button>
      </div>
      {rule.id === "balance" ? (
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-red-50 p-3">
            <p className="text-[11px] text-slate-500">当前余额</p>
            <p className="mt-1 text-lg font-black text-shuguang-red">{balanceText}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-[11px] text-slate-500">预计可支撑</p>
            <p className="mt-1 text-lg font-black text-shuguang-ink">{supportDaysText}</p>
          </div>
        </div>
      ) : null}
      <div className="mt-3 space-y-2 text-xs leading-5">
        <p className="rounded-xl bg-slate-50 px-3 py-2 text-slate-600">触发说明：{rule.triggerText}</p>
        <p className="rounded-xl bg-amber-50 px-3 py-2 text-amber-800">影响：{rule.impactText}</p>
        <p className="rounded-xl bg-red-50 px-3 py-2 text-slate-700">推荐动作：{rule.recommendation}</p>
      </div>
      <div className="mt-3 flex gap-2">
        <button onClick={onPrimary} className="flex h-10 flex-1 items-center justify-center gap-1 rounded-full bg-shuguang-red text-xs font-black text-white">
          {rule.primaryAction ?? "处理"}
          <ChevronRight size={14} />
        </button>
        <button onClick={onSecondary} className="h-10 flex-1 rounded-full bg-slate-100 text-xs font-black text-slate-700">
          {rule.secondaryAction ?? "编辑设置"}
        </button>
      </div>
    </article>
  );
}
