import { ReportCard } from "../components/ReportCard";

export function ReportPage({ onFeedback }: { onFeedback: (text: string) => void }) {
  return (
    <div className="space-y-4">
      <header className="mb-4">
        <h1 className="text-xl font-black tracking-normal">昨日投放简报</h1>
        <p className="mt-1 text-xs font-medium text-slate-500">2026-05-30｜小薯美妆旗舰店</p>
      </header>
      <ReportCard onFeedback={onFeedback} />
    </div>
  );
}
