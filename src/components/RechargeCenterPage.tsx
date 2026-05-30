import { useState } from "react";

export function RechargeCenterPage({
  balance,
  supportDays,
  onClose,
  onRecharge,
  onBudget,
  onLater,
}: {
  balance: number;
  supportDays: number;
  onClose: () => void;
  onRecharge: (amount: number) => void;
  onBudget: () => void;
  onLater: () => void;
}) {
  const [amount, setAmount] = useState(2000);
  const [showBudget, setShowBudget] = useState(false);
  return (
    <div className="absolute inset-0 z-50 flex items-end bg-slate-950/30 p-4 backdrop-blur-[2px]">
      <section className="max-h-[88%] w-full overflow-y-auto rounded-3xl bg-white p-5 shadow-soft">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-black">资金余额</h2>
            <p className="mt-1 text-xs leading-5 text-slate-500">基于近 3 日平均消耗，薯光建议充值 ¥2,000。</p>
          </div>
          <button onClick={onClose} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">关闭</button>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {[
            ["当前余额", `¥${balance.toLocaleString()}`],
            ["预计可支撑", `${supportDays} 天`],
            ["今日消耗", "¥326"],
            ["近 3 日日均消耗", "¥710"],
            ["建议充值金额", "¥2,000"],
            ["预计可支撑至", "4.6 天"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-slate-50 p-3">
              <p className="text-xs text-slate-500">{label}</p>
              <p className="mt-1 text-lg font-black text-shuguang-ink">{value}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 rounded-2xl bg-red-50 p-3 text-xs leading-5 text-slate-700">基于近 3 日平均消耗，薯光建议充值 ¥2,000，避免明早高峰时段因余额不足影响跑量。</p>
        <div className="mt-4">
          <p className="text-xs font-black text-slate-600">充值金额</p>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {[500, 1000, 2000, 5000].map((item) => (
              <button key={item} onClick={() => setAmount(item)} className={`h-10 rounded-full text-xs font-black ${amount === item ? "bg-shuguang-red text-white" : "bg-slate-100 text-slate-600"}`}>
                ¥{item}
              </button>
            ))}
            <button onClick={() => setAmount(2000)} className="h-10 rounded-full bg-slate-100 text-xs font-black text-slate-600">自定义</button>
          </div>
        </div>
        {showBudget ? (
          <div className="mt-4 rounded-2xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
            建议暂缓 C 计划预算，将预算优先保留给 A 计划和 B 计划。
          </div>
        ) : null}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <button onClick={() => onRecharge(amount)} className="h-11 rounded-full bg-shuguang-red text-xs font-black text-white">立即充值</button>
          <button
            onClick={() => {
              setShowBudget(true);
              onBudget();
            }}
            className="h-11 rounded-full bg-slate-900 text-xs font-black text-white"
          >
            调整预算
          </button>
          <button onClick={onLater} className="h-11 rounded-full bg-slate-100 text-xs font-black text-slate-700">稍后提醒</button>
        </div>
      </section>
    </div>
  );
}
