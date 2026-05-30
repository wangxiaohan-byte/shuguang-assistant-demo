import { useState } from "react";

export function WatchSettingItem({ title, hint, enabled }: { title: string; hint: string; enabled: boolean }) {
  const [checked, setChecked] = useState(enabled);
  return (
    <button
      onClick={() => setChecked((value) => !value)}
      className="flex w-full items-center justify-between gap-3 rounded-2xl bg-white p-4 text-left shadow-sm"
    >
      <span>
        <span className="block text-sm font-bold text-shuguang-ink">{title}</span>
        <span className="mt-1 block text-xs leading-5 text-slate-500">{hint}</span>
      </span>
      <span className={`relative h-7 w-12 shrink-0 rounded-full p-1 transition ${checked ? "bg-shuguang-red" : "bg-slate-300"}`}>
        <span className={`block h-5 w-5 rounded-full bg-white shadow transition ${checked ? "translate-x-5" : "translate-x-0"}`} />
      </span>
    </button>
  );
}
