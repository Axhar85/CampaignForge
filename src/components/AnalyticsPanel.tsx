import { deviceBreakdown, operatorBreakdown } from "@/lib/mock-data";

function Breakdown({ title, items }: { title: string; items: { label: string; value: number }[] }) {
  return (
    <section className="rounded-lg border border-ink/10 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-bold text-ink">{title}</h2>
      <div className="mt-4 space-y-4">
        {items.map((item) => (
          <div key={item.label}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-ink">{item.label}</span>
              <span className="text-ink/60">{item.value}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-ink/10">
              <div className="h-2 rounded-full bg-moss" style={{ width: `${item.value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AnalyticsPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Breakdown title="Device Breakdown" items={deviceBreakdown} />
      <Breakdown title="Country / Operator" items={operatorBreakdown} />
    </div>
  );
}
