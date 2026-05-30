import { CheckCircle2 } from "lucide-react";

export function Toast({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="absolute inset-x-6 bottom-24 z-50 animate-[toastIn_0.22s_ease-out] rounded-2xl bg-slate-950/95 px-4 py-3 text-sm font-semibold text-white shadow-soft">
      <div className="flex items-center justify-center gap-2">
        <CheckCircle2 size={16} className="text-emerald-300" />
        <span>{message}</span>
      </div>
    </div>
  );
}
