export function AuditTimeline({ items }: { items: string[] }) {
  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={item} className="flex gap-2 text-xs text-slate-600">
          <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${index === items.length - 1 ? "bg-shuguang-red" : "bg-slate-300"}`} />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}
