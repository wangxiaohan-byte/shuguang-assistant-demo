import { Share2, TrendingDown, TrendingUp } from "lucide-react";
import { report } from "../data/mockData";

export function ReportCard({ onFeedback }: { onFeedback: (text: string) => void }) {
  return (
    <section className="rounded-3xl bg-white p-4 shadow-soft">
      <div className="rounded-2xl bg-[linear-gradient(135deg,#ff2442,#ff7b91)] p-4 text-white shadow-lift">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium opacity-80">薯光助手</p>
            <h2 className="mt-1 text-xl font-black">{report.date}</h2>
          </div>
          <Share2 size={22} />
        </div>
        <p className="mt-4 text-sm leading-6 opacity-95">{report.summary}</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {report.metrics.map((metric) => (
          <div key={metric.label} className="rounded-2xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">{metric.label}</p>
            <p className="mt-1 text-lg font-black">{metric.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-2xl bg-slate-50 p-3">
        <p className="text-sm font-black">关键变化</p>
        <div className="mt-3 space-y-3">
          {[
            ["消耗较前日", "+18%", "up", "w-[68%]"],
            ["线索成本较前日", "+12%", "up", "w-[56%]"],
            ["点击率较前日", "-8%", "down", "w-[42%]"],
          ].map(([label, value, trend, width]) => (
            <div key={label}>
              <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                <span>{label}</span>
                <span className={`flex items-center gap-1 ${trend === "up" ? "text-shuguang-red" : "text-emerald-700"}`}>
                  {trend === "up" ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                  {value}
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-white">
                <div className={`h-full rounded-full ${trend === "up" ? "bg-shuguang-red" : "bg-emerald-500"} ${width}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 rounded-2xl bg-red-50 p-4">
        <p className="text-sm font-black text-shuguang-red">AI 总结</p>
        <p className="mt-2 text-sm font-semibold leading-6 text-slate-700">{report.summary}</p>
      </div>
      <div className="mt-4">
        <p className="text-sm font-bold">今日建议</p>
        <div className="mt-3 space-y-2">
        {report.suggestions.map((item, index) => (
          <div key={item} className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm font-medium text-slate-700">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-shuguang-red text-xs text-white">{index + 1}</span>
            {item}
          </div>
        ))}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {["分享简报", "查看异常计划", "生成周报"].map((label, index) => (
          <button key={label} onClick={() => onFeedback(label === "分享简报" ? "已生成可分享简报卡片" : `${label}已准备完成`)} className={`h-10 rounded-full text-xs font-bold ${index === 0 ? "bg-shuguang-red text-white" : "bg-slate-900 text-white"}`}>
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
