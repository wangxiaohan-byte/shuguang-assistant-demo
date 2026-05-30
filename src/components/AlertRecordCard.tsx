import type { AlertRecord } from "../types";

export function AlertRecordCard({
  record,
  onAction,
}: {
  record: AlertRecord;
  onAction: () => void;
}) {
  const statusClass =
    record.status === "待处理" ? "bg-red-50 text-shuguang-red" : record.status === "已处理" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500";
  return (
    <article className="rounded-2xl bg-white p-3 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-slate-400">{record.time}｜{record.type}</p>
          <p className="mt-1 text-sm font-semibold leading-5 text-slate-700">{record.summary}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2 py-1 text-[11px] font-black ${statusClass}`}>{record.status}</span>
      </div>
      <button onClick={onAction} className="mt-3 h-9 rounded-full bg-slate-900 px-3 text-xs font-bold text-white">
        {record.actionLabel}
      </button>
    </article>
  );
}
