import { cn } from "@/lib/utils";

export function Field({
  label,
  hint,
  children
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-ink">{label}</span>
      {hint ? <p className="text-xs text-muted">{hint}</p> : null}
      {children}
    </label>
  );
}

const baseInput =
  "w-full rounded-2xl border border-line bg-white/85 px-4 py-3 text-sm text-ink outline-none transition focus:border-accent/60 focus:bg-white";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(baseInput, props.className)} {...props} />;
}

export function Textarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  return (
    <textarea
      className={cn(baseInput, "min-h-[110px] resize-y", props.className)}
      {...props}
    />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(baseInput, props.className)} {...props} />;
}
