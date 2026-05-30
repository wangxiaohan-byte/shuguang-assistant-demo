export function TicketProgressTimeline({ timeline }: { timeline: string[] }) {
  return (
    <div className="space-y-2">
      {timeline.map((item, index) => (
        <div key={`${item}-${index}`} className="flex gap-2">
          <div className="flex flex-col items-center">
            <span className={`h-3 w-3 rounded-full ${index === timeline.length - 1 ? "bg-violet-500" : "bg-emerald-500"}`} />
            {index < timeline.length - 1 ? <span className="h-5 w-px bg-slate-200" /> : null}
          </div>
          <p className="text-xs font-semibold leading-4 text-slate-600">{item}</p>
        </div>
      ))}
    </div>
  );
}
