import type { ReactNode } from "react";
import type { PageKey, TabKey } from "../types";
import { BottomNav } from "./BottomNav";

const tabKeys: TabKey[] = ["home", "chat", "watch", "audit", "report"];

export function AppShell({
  activePage,
  children,
  onTabChange,
}: {
  activePage: PageKey;
  children: ReactNode;
  onTabChange: (tab: TabKey) => void;
}) {
  const activeTab: TabKey = tabKeys.includes(activePage as TabKey) ? (activePage as TabKey) : "chat";
  return (
    <div className="relative h-full">
      <div className="absolute inset-x-0 top-0 z-20 bg-shuguang-mist/95 px-4 pb-2 pt-3 backdrop-blur">
        <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
          <span>小薯美妆旗舰店</span>
          <span className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-700">24h 值班中</span>
        </div>
      </div>
      <main className="h-full overflow-y-auto px-4 pb-24 pt-14">{children}</main>
      <BottomNav active={activeTab} onChange={onTabChange} />
    </div>
  );
}
