import type { QuickAction } from "../types";

export function QuickActionGrid({ actions, onAction }: { actions: QuickAction[]; onAction: (action: QuickAction) => void }) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-bold">快捷任务</h2>
        <span className="text-xs text-slate-400">轻输入，高时效</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => onAction(action)}
              className="flex min-h-[82px] flex-col items-center justify-center gap-2 rounded-2xl bg-slate-50 px-2 py-3 text-center transition hover:bg-red-50 hover:text-shuguang-red active:scale-95"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-shuguang-red shadow-sm">
                <Icon size={19} />
              </span>
              <span className="text-xs font-semibold leading-4">{action.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
