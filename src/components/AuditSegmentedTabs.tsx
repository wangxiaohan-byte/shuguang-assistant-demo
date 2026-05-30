import type { AuditTabKey } from "../types";

const tabs: { key: AuditTabKey; label: string }[] = [
  { key: "precheck", label: "素材预检" },
  { key: "progress", label: "审核进度" },
  { key: "tickets", label: "工单跟进" },
];

export function AuditSegmentedTabs({ active, onChange }: { active: AuditTabKey; onChange: (tab: AuditTabKey) => void }) {
  return (
    <div className="grid grid-cols-3 gap-1 rounded-2xl bg-white p-1 shadow-sm">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`h-10 rounded-xl text-xs font-black transition ${active === tab.key ? "bg-shuguang-red text-white shadow-lift" : "text-slate-500"}`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
