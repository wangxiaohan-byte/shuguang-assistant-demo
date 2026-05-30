export function SuggestionCard({ items }: { items: string[] }) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm">
      <h3 className="text-sm font-bold">今日建议</h3>
      <div className="mt-3 space-y-2">
        {items.map((item, index) => (
          <div key={item} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-shuguang-red text-xs font-bold text-white">{index + 1}</span>
            <span className="text-sm font-medium text-slate-700">{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
