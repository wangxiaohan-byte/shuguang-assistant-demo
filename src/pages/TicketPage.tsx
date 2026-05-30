import { ChevronLeft, Headphones } from "lucide-react";
import { TicketSummaryCard } from "../components/TicketSummaryCard";

export function TicketPage({
  submitted,
  onSubmit,
  onCopy,
  onBack,
  demoStep,
}: {
  submitted: boolean;
  onSubmit: () => void;
  onCopy: () => void;
  onBack: () => void;
  demoStep: string;
}) {
  return (
    <div className={`space-y-4 ${demoStep === "ticket" ? "rounded-3xl ring-2 ring-shuguang-red" : ""}`}>
      <header className="mb-4 flex items-center gap-3">
        <button onClick={onBack} className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm">
          <ChevronLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-normal">工单兜底</h1>
          <p className="mt-1 text-xs font-medium text-slate-500">AI 不确定时交给人工确认</p>
        </div>
      </header>
      <TicketSummaryCard submitted={submitted} onSubmit={onSubmit} onCopy={onCopy} onBack={onBack} />
      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2 text-shuguang-red">
          <Headphones size={17} />
          <p className="text-sm font-bold">兜底策略</p>
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-600">涉及资质、审核规则、品牌证明等高风险判断时，薯光只做信息整理与建议，最终由人工确认。</p>
      </section>
    </div>
  );
}
