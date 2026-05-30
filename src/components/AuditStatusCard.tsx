import { Clock3 } from "lucide-react";
import type { AuditItem, AuditStatus } from "../types";

function statusClass(status: AuditStatus) {
  if (status === "reviewing") return "bg-blue-50 text-blue-700";
  if (status === "rejected") return "bg-red-50 text-shuguang-red";
  if (status === "approved") return "bg-emerald-50 text-emerald-700";
  return "bg-violet-50 text-violet-700";
}

export function AuditStatusCard({
  item,
  highlighted,
  onReason,
  onRework,
  onResubmit,
  onTicket,
}: {
  item: AuditItem;
  highlighted?: boolean;
  onReason: () => void;
  onRework: () => void;
  onResubmit: () => void;
  onTicket: () => void;
}) {
  return (
    <article className={`rounded-2xl bg-white p-4 shadow-sm ${highlighted ? "ring-2 ring-shuguang-red" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-black leading-5 text-shuguang-ink">{item.creativeName}</h3>
          <p className="mt-1 text-xs text-slate-500">{item.planName}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2 py-1 text-[11px] font-black ${statusClass(item.status)}`}>{item.statusText}</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-slate-500">
        <p>提交：{item.submittedAt}</p>
        <p>更新：{item.lastUpdatedAt}</p>
      </div>
      <div className="mt-2 flex items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
        <Clock3 size={14} />
        {item.eta}
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {item.riskTags.map((tag) => (
          <span key={tag} className="rounded-full bg-amber-50 px-2 py-1 text-[11px] font-bold text-amber-700">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button onClick={onReason} className="h-9 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
          查看原因
        </button>
        <button onClick={onRework} className="h-9 rounded-full bg-shuguang-red text-xs font-bold text-white">
          AI 修改
        </button>
        <button onClick={onResubmit} className="h-9 rounded-full bg-slate-900 text-xs font-bold text-white">
          重新提交
        </button>
        <button onClick={onTicket} className="h-9 rounded-full bg-violet-50 text-xs font-bold text-violet-700">
          转人工工单
        </button>
      </div>
    </article>
  );
}
