import { BellRing } from "lucide-react";

export function WatchStatusCard({
  enabled,
  onToggle,
  handledCount,
}: {
  enabled: boolean;
  onToggle: () => void;
  handledCount: number;
}) {
  return (
    <section className="rounded-3xl bg-slate-900 p-5 text-white shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-shuguang-gold">
            <BellRing size={18} />
            <p className="text-xs font-bold">个性化预警中心</p>
          </div>
          <h1 className="mt-2 text-2xl font-black">薯光 24h 值班</h1>
          <p className="mt-2 text-sm leading-6 text-white/70">正在为你监控账户余额、消耗异常、审核状态和线索响应</p>
        </div>
        <button onClick={onToggle} className={`relative mt-1 h-8 w-14 shrink-0 rounded-full p-1 transition ${enabled ? "bg-shuguang-red" : "bg-slate-500"}`}>
          <span className={`block h-6 w-6 rounded-full bg-white shadow transition ${enabled ? "translate-x-6" : "translate-x-0"}`} />
        </button>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {[
          ["值班状态", enabled ? "已开启" : "已关闭"],
          ["正在监控", "7 类风险"],
          ["今日已提醒", "3 次"],
          ["已处理风险", `${handledCount} 项`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-white/10 p-2">
            <p className="text-[10px] text-white/60">{label}</p>
            <p className="mt-1 text-xs font-black">{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
