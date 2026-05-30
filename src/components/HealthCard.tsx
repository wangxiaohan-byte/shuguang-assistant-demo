import { Activity, TrendingDown } from "lucide-react";
import type { Metric } from "../types";

export function HealthCard({ score, metrics }: { score: number; metrics: Metric[] }) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">账户健康分</p>
          <div className="mt-1 flex items-end gap-1">
            <span className="text-4xl font-black tracking-normal text-shuguang-ink">{score}</span>
            <span className="pb-1 text-sm font-semibold text-slate-400">/ 100</span>
          </div>
          <p className="mt-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-black text-amber-700">存在 3 个待处理风险</p>
        </div>
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
          <div className="absolute inset-2 rounded-full border-[7px] border-red-100" />
          <div className="absolute inset-2 rounded-full border-[7px] border-shuguang-red border-r-transparent border-t-transparent rotate-45" />
          <Activity className="relative text-shuguang-red" size={25} />
        </div>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full w-[72%] rounded-full bg-[linear-gradient(90deg,#ff2442,#f7a928)]" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {metrics.map((metric, index) => (
          <div key={metric.label} className="rounded-xl bg-slate-50 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-500">{metric.label}</span>
              {index === 0 ? <TrendingDown size={14} className="text-shuguang-red" /> : null}
            </div>
            <p className="mt-1 text-lg font-bold text-shuguang-ink">{metric.value}</p>
            <p className="mt-1 min-h-8 text-[11px] leading-4 text-slate-500">{metric.hint}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
