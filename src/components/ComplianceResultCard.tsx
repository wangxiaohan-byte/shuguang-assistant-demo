import { AlertCircle, CheckCircle2, Sparkles } from "lucide-react";

export function ComplianceResultCard({
  rewritten,
  onRewrite,
  onTicket,
  onSubmitReview,
  onRecheck,
}: {
  rewritten?: string;
  onRewrite: () => void;
  onTicket: () => void;
  onSubmitReview: () => void;
  onRecheck: () => void;
}) {
  return (
    <section className="space-y-3">
      <div className="rounded-2xl border border-amber-100 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-amber-50 px-2 py-1 text-[11px] font-bold text-amber-700">中风险</span>
          <span className="text-xs font-semibold text-slate-500">建议修改后再提交</span>
        </div>
        <div className="mt-3 rounded-xl bg-slate-50 p-3">
          <p className="text-sm font-black text-shuguang-ink">预检结果：建议修改后再提交</p>
          <p className="mt-1 text-xs font-semibold text-emerald-700">按建议修改后，通过概率预计提升至 82%</p>
        </div>
        <div className="mt-3 space-y-2">
          {["标题存在绝对化表达", "正文存在功效承诺", "图片疑似出现站外联系方式"].map((item, index) => (
            <div key={item} className="flex gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              <span>风险 {index + 1}：{item}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <p className="text-sm font-bold">修改建议</p>
        <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-600">
          <p>原表达：7 天彻底改善暗沉。</p>
          <p className="mt-1 text-amber-700">风险解释：该表达容易被判断为绝对化效果承诺。</p>
          <p className="mt-1 text-shuguang-red">建议表达：连续使用后，感觉肤色状态更稳定。</p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button onClick={onRewrite} className="h-10 rounded-full bg-shuguang-red text-xs font-bold text-white">
            一键生成合规版
          </button>
          <button onClick={onRecheck} className="h-10 rounded-full bg-slate-100 text-xs font-bold text-slate-700">重新预检</button>
          <button onClick={onSubmitReview} className="h-10 rounded-full bg-slate-900 text-xs font-bold text-white">提交审核</button>
          <button onClick={onTicket} className="h-10 rounded-full bg-amber-100 text-xs font-bold text-amber-800">
            转人工确认
          </button>
        </div>
      </div>
      {rewritten ? (
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-shuguang-red">
            <Sparkles size={17} />
            <p className="text-sm font-bold">合规版文案</p>
          </div>
          <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm leading-6 text-slate-700">{rewritten}</p>
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-emerald-700">
            <CheckCircle2 size={15} />
            已弱化绝对承诺，保留用户体验表达
          </div>
        </div>
      ) : null}
    </section>
  );
}
