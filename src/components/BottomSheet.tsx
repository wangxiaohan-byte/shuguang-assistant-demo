import type { ReactNode } from "react";

export function BottomSheet({
  title,
  subtitle,
  children,
  onClose,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="absolute inset-0 z-50 flex items-end bg-slate-950/30 p-4 backdrop-blur-[2px]">
      <section className="max-h-[88%] w-full overflow-y-auto rounded-3xl bg-white p-5 shadow-soft">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-black">{title}</h2>
            {subtitle ? <p className="mt-1 text-xs leading-5 text-slate-500">{subtitle}</p> : null}
          </div>
          <button onClick={onClose} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
            关闭
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
