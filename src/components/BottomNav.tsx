import { BadgeCheck, BellRing, FileText, Home, MessageCircle } from "lucide-react";
import type { TabKey } from "../types";

const items: { key: TabKey; label: string; icon: typeof Home }[] = [
  { key: "home", label: "首页", icon: Home },
  { key: "chat", label: "问薯光", icon: MessageCircle },
  { key: "watch", label: "值班", icon: BellRing },
  { key: "audit", label: "审核", icon: BadgeCheck },
  { key: "report", label: "简报", icon: FileText },
];

export function BottomNav({ active, onChange }: { active: TabKey; onChange: (tab: TabKey) => void }) {
  return (
    <nav className="absolute inset-x-0 bottom-0 z-30 border-t border-slate-200/80 bg-white/95 px-4 pb-3 pt-2 backdrop-blur">
      <div className="grid grid-cols-5 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const selected = active === item.key;
          return (
            <button
              key={item.key}
              className={`flex h-12 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-medium transition active:scale-95 ${
                selected ? "bg-red-50 text-shuguang-red shadow-sm" : "text-slate-500 hover:bg-slate-50"
              }`}
              onClick={() => onChange(item.key)}
            >
              <Icon size={19} strokeWidth={selected ? 2.6 : 2} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
