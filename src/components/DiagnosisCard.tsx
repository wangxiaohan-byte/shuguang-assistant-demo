import { CheckCircle2, ShieldAlert } from "lucide-react";
import type { DiagnosisCheck, EngineResponse } from "../types";

function checklistColor(status: DiagnosisCheck["status"]) {
  if (status === "风险") return "bg-red-50 text-shuguang-red";
  if (status === "观察") return "bg-amber-50 text-amber-700";
  return "bg-emerald-50 text-emerald-700";
}

export function DiagnosisCard({
  response,
  onAction,
}: {
  response: EngineResponse;
  onAction: (label: string, feedback: string, type?: string) => void;
}) {
  return (
    <div className="space-y-3">
      <section className="rounded-2xl border border-red-100 bg-white p-3 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-red-50 px-2 py-1 text-[11px] font-bold text-shuguang-red">{response.intent}</span>
          <span className="rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700">置信度：{response.confidence}</span>
        </div>
        <h3 className="mt-3 text-base font-black">{response.title}</h3>
        <div className="mt-2 rounded-xl bg-slate-50 p-3">
          <p className="text-[11px] font-semibold text-slate-500">结论</p>
          <p className="mt-1 text-sm font-semibold leading-5 text-shuguang-ink">{response.conclusion}</p>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-3 shadow-sm">
        <p className="text-xs font-bold text-slate-600">证据</p>
        <div className="mt-2 space-y-2">
          {response.evidence.map((item) => (
            <div key={item} className="flex gap-2 rounded-xl bg-slate-50 p-2 text-xs leading-5 text-slate-600">
              <CheckCircle2 className="mt-0.5 shrink-0 text-shuguang-mint" size={15} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {response.checklist ? (
        <section className="rounded-2xl bg-white p-3 shadow-sm">
          <p className="text-xs font-bold text-slate-600">{response.diagnosisSummary ?? "薯光已完成 8 项排查"}</p>
          <div className="mt-2 space-y-2">
            {response.checklist.map((item) => (
              <div key={item.label} className={`rounded-xl px-3 py-2 text-[11px] font-semibold leading-4 ${checklistColor(item.status)}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} />
                    {item.label}
                  </span>
                  <span className="shrink-0 rounded-full bg-white/70 px-2 py-0.5 text-[10px]">{item.status}</span>
                </div>
                <p className="mt-1 text-[11px] font-medium leading-5 text-slate-500">{item.finding}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {response.diagnosisReasons ? (
        <section className="rounded-2xl bg-white p-3 shadow-sm">
          <p className="text-xs font-bold text-slate-600">主要原因</p>
          <div className="mt-2 space-y-2">
            {response.diagnosisReasons.map((reason) => (
              <div key={reason.title} className="rounded-xl border border-red-100 bg-red-50 p-3">
                <p className="text-sm font-black text-shuguang-red">{reason.title}</p>
                <p className="mt-1 text-xs font-semibold leading-5 text-slate-700">{reason.detail}</p>
                <p className="mt-1 text-[11px] leading-5 text-slate-500">{reason.impact}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="rounded-2xl bg-white p-3 shadow-sm">
        <p className="text-xs font-bold text-slate-600">建议动作</p>
        <div className="mt-2 space-y-2">
          {response.suggestions.map((item) => (
            <p key={item} className="rounded-xl bg-red-50 px-3 py-2 text-xs leading-5 text-slate-700">
              {item}
            </p>
          ))}
        </div>
        {response.highRisk ? (
          <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
            <ShieldAlert className="mt-0.5 shrink-0" size={16} />
            <span>高风险操作建议二次确认，涉及审核、资质或提交动作时可转人工兜底。</span>
          </div>
        ) : null}
        <div className="mt-3 flex flex-wrap gap-2">
          {response.actions.map((action) => (
            <button
              key={action.label}
              onClick={() => onAction(action.label, action.feedback, action.type)}
              className={`h-9 rounded-full px-3 text-xs font-bold ${
                action.type === "danger" || action.type === "ticket" ? "bg-slate-900 text-white" : "bg-shuguang-red text-white"
              }`}
            >
              {action.label}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-white p-3 text-xs text-slate-500 shadow-sm">
        <p>答案来源：{response.source}</p>
      </section>
    </div>
  );
}
