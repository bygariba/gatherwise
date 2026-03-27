export function Progress({
  value,
  label
}: {
  value: number;
  label?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-muted">
        <span>{label ?? "Progress"}</span>
        <span>{Math.round(value)}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/80">
        <div
          className="h-2 rounded-full bg-accent transition-all duration-300"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
