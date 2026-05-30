import { Sparkles } from "lucide-react";
import type { AuditItem } from "../types";

export function ReworkSuggestionCard({
  item,
  applied,
  onUse,
  onRegenerate,
  onPrecheck,
  onSubmit,
}: {
  item: AuditItem;
  applied?: boolean;
  onUse: () => void;
  onRegenerate: () => void;
  onPrecheck: () => void;
  onSubmit: () => void;
}) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2 text-shuguang-red">
        <Sparkles size={17} />
        <p className="text-sm font-black">AI 修改建议</p>
      </div>
      <div className="mt-3 space-y-2">
        <div className="rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-600">
          <p className="font-bold text-slate-500">原表达</p>
          <p className="mt-1">{item.originalText}</p>
        </div>
        <div className="rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
          <p className="font-bold">风险解释</p>
          <p className="mt-1">该表达容易被判断为绝对化效果承诺。</p>
        </div>
        <div className="rounded-xl bg-red-50 p-3 text-xs leading-5 text-slate-700">
          <p className="font-bold text-shuguang-red">建议表达</p>
          <p className="mt-1">{item.suggestedText}</p>
        </div>
      </div>
      {applied ? <p className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">已应用修改建议</p> : null}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button onClick={onUse} className="h-9 rounded-full bg-shuguang-red text-xs font-bold text-white">
          使用该版本
        </button>
        <button onClick={onRegenerate} className="h-9 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
          重新生成
        </button>
        <button onClick={onPrecheck} className="h-9 rounded-full bg-amber-50 text-xs font-bold text-amber-700">
          重新预检
        </button>
        <button onClick={onSubmit} className="h-9 rounded-full bg-slate-900 text-xs font-bold text-white">
          提交审核
        </button>
      </div>
    </section>
  );
}
