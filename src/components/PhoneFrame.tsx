import type { ReactNode } from "react";

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#fff2f4_0,#f6f7fb_34%,#eceff6_100%)] px-3 py-5 text-shuguang-ink">
      <div className="mx-auto h-[calc(100vh-40px)] max-h-[860px] min-h-[720px] w-[390px] max-w-full overflow-hidden rounded-[34px] border border-white/80 bg-white shadow-soft ring-8 ring-slate-900/5">
        <div className="h-full overflow-hidden rounded-[30px] bg-shuguang-mist">{children}</div>
      </div>
    </div>
  );
}
