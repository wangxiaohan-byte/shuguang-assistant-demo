export function StatusBadge({
  children,
  tone = "normal",
}: {
  children: string;
  tone?: "normal" | "risk" | "success" | "info" | "manual";
}) {
  const className =
    tone === "risk"
      ? "bg-red-50 text-shuguang-red"
      : tone === "success"
        ? "bg-emerald-50 text-emerald-700"
        : tone === "info"
          ? "bg-blue-50 text-blue-700"
          : tone === "manual"
            ? "bg-violet-50 text-violet-700"
            : "bg-slate-100 text-slate-600";
  return <span className={`rounded-full px-2 py-1 text-[11px] font-black ${className}`}>{children}</span>;
}
