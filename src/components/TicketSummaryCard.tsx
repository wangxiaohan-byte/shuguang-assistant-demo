import { ClipboardList } from "lucide-react";
import { ticketSummary } from "../data/mockData";

export function TicketSummaryCard({
  submitted,
  onSubmit,
  onCopy,
  onBack,
}: {
  submitted: boolean;
  onSubmit: () => void;
  onCopy: () => void;
  onBack: () => void;
}) {
  const rows = [
    ["账户名称", ticketSummary.accountName],
    ["问题类型", ticketSummary.issueType],
    ["相关计划", ticketSummary.relatedPlan],
    ["相关创意", ticketSummary.relatedCreative],
    ["用户原始问题", ticketSummary.originalQuestion],
    ["AI 已排查项", ticketSummary.checkedItems],
    ["建议人工确认点", ticketSummary.humanCheckPoint],
  ];
  return (
    <section className="rounded-3xl bg-white p-4 shadow-soft">
      <div className="flex items-start gap-3">
        <div className="rounded-2xl bg-red-50 p-3 text-shuguang-red">
          <ClipboardList size={22} />
        </div>
        <div>
          <h2 className="text-lg font-black">人工转接</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">这个问题涉及资质或审核规则，建议转人工确认。</p>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {rows.map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-slate-50 p-3">
            <p className="text-[11px] font-bold text-slate-400">{label}</p>
            <p className="mt-1 text-sm leading-5 text-slate-700">{value}</p>
          </div>
        ))}
      </div>
      {submitted ? (
        <div className="mt-4 rounded-2xl bg-emerald-50 p-4 text-sm font-bold text-emerald-700">工单已提交，预计 15 分钟内响应。</div>
      ) : null}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <button onClick={onSubmit} className="h-11 rounded-full bg-shuguang-red text-xs font-bold text-white">
          提交工单
        </button>
        <button onClick={onCopy} className="h-11 rounded-full bg-slate-900 text-xs font-bold text-white">
          复制问题摘要
        </button>
        <button onClick={onBack} className="h-11 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
          继续问薯光
        </button>
      </div>
    </section>
  );
}
