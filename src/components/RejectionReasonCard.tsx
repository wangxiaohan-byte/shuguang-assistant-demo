import { AlertTriangle } from "lucide-react";
import type { AuditItem } from "../types";

export function RejectionReasonCard({
  item,
  onExplain,
  onSuggest,
  onPrecheck,
  onTicket,
}: {
  item: AuditItem;
  onExplain: () => void;
  onSuggest: () => void;
  onPrecheck: () => void;
  onTicket: () => void;
}) {
  const reasons = item.rejectionReasons.length
    ? item.rejectionReasons
    : ["当前创意未发现驳回原因，建议继续关注审核结果。"];

  return (
    <section className="rounded-2xl border border-red-100 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2 text-shuguang-red">
        <AlertTriangle size={17} />
        <p className="text-sm font-black">驳回原因摘要</p>
      </div>
      <div className="mt-3 rounded-xl bg-red-50 p-3">
        <p className="text-xs font-bold text-shuguang-red">审核结论：未通过</p>
        <div className="mt-2 space-y-1 text-xs leading-5 text-slate-700">
          {reasons.map((reason, index) => (
            <p key={reason}>{index + 1}. {reason}；</p>
          ))}
        </div>
      </div>
      <div className="mt-3 rounded-xl bg-slate-50 p-3">
        <p className="text-xs font-bold text-slate-500">影响范围</p>
        <p className="mt-1 text-sm font-semibold leading-6 text-slate-700">{item.contributionText}</p>
        <p className="mt-1 text-xs font-semibold text-shuguang-red">建议优先级：先修改标题和正文，再处理图片中的联系方式。</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button onClick={onExplain} className="h-9 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
          AI 解读原因
        </button>
        <button onClick={onSuggest} className="h-9 rounded-full bg-shuguang-red text-xs font-bold text-white">
          生成修改建议
        </button>
        <button onClick={onPrecheck} className="h-9 rounded-full bg-amber-50 text-xs font-bold text-amber-700">
          重新预检
        </button>
        <button onClick={onTicket} className="h-9 rounded-full bg-violet-50 text-xs font-bold text-violet-700">
          创建人工复核工单
        </button>
      </div>
    </section>
  );
}
