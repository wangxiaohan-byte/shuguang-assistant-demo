import { Bot, Play, Sparkles } from "lucide-react";
import { HealthCard } from "../components/HealthCard";
import { QuickActionGrid } from "../components/QuickActionGrid";
import { RiskCard } from "../components/RiskCard";
import { account, demoSteps, healthMetrics, quickActions, risks } from "../data/mockData";
import type { QuickAction } from "../types";

export function HomePage({
  onQuickAction,
  onRiskAction,
  onRiskSecondaryAction,
  onAuditTodo,
  onDemo,
  demoStep,
}: {
  onQuickAction: (action: QuickAction) => void;
  onRiskAction: (riskId: string) => void;
  onRiskSecondaryAction: (riskId: string) => void;
  onAuditTodo: () => void;
  onDemo: () => void;
  demoStep: string;
}) {
  return (
    <div className="space-y-4">
      <section className="rounded-3xl bg-[linear-gradient(145deg,#ff2442,#ff6d85)] p-5 text-white shadow-lift">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium opacity-80">早上好，小薯美妆旗舰店</p>
            <h1 className="mt-1 text-2xl font-black tracking-normal">薯光助手</h1>
            <p className="mt-4 text-sm font-semibold">已完成今日账户巡检，发现 {account.risksCount} 个待处理风险。</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/18">
            <Bot size={25} />
          </div>
        </div>
        <button onClick={onDemo} className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-shuguang-red">
          <Play size={16} />
          播放完整演示
        </button>
      </section>

      <HealthCard score={account.healthScore} metrics={healthMetrics} />

      <button onClick={onAuditTodo} className="w-full rounded-2xl border border-red-100 bg-white p-4 text-left shadow-sm active:scale-[0.99]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-red-50 text-shuguang-red">
              <Sparkles size={18} />
            </span>
            <span>
            <p className="text-sm font-black text-shuguang-ink">审核待办</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">2 条创意待修改，1 个工单待补充材料</p>
            </span>
          </div>
          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-black text-shuguang-red">去处理</span>
        </div>
      </button>

      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base font-black">主动风险提醒</h2>
          <span className="rounded-full bg-red-50 px-2 py-1 text-[11px] font-bold text-shuguang-red">实时监控</span>
        </div>
        {risks.map((risk, index) => (
          <RiskCard
            key={risk.id}
            risk={risk}
            active={demoStep === "risk" && index === 0}
            onAction={() => onRiskAction(risk.id)}
            secondaryAction={risk.id === "creative-rejected" ? "创建工单" : risk.id === "low-balance" ? "设置提醒" : undefined}
            onSecondaryAction={() => onRiskSecondaryAction(risk.id)}
          />
        ))}
      </section>

      <QuickActionGrid actions={quickActions} onAction={onQuickAction} />
      <DemoRail active={demoStep} />
    </div>
  );
}

function DemoRail({ active }: { active: string }) {
  if (!active) return null;
  return (
    <section className="rounded-2xl bg-slate-900 p-3 text-white">
      <p className="text-xs font-bold text-white/70">完整演示路径</p>
      <div className="mt-2 flex gap-2 overflow-x-auto">
        {demoSteps.map((step) => {
          const Icon = step.icon;
          return (
            <span key={step.key} className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-2 text-xs font-bold ${active === step.key ? "bg-shuguang-red" : "bg-white/10"}`}>
              <Icon size={14} />
              {step.label}
            </span>
          );
        })}
      </div>
    </section>
  );
}
