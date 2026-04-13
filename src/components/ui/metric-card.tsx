type Variant =
  | "neutral"
  | "warning"
  | "success"
  | "danger"
  | "info";

type MetricCardProps = {
  title: string;
  value: string | number;
  variant?: Variant;
};

const variantStyles: Record<Variant, string> = {
  neutral: "bg-slate-100 text-slate-900",
  warning: "bg-amber-100 text-amber-900",
  success: "bg-emerald-100 text-emerald-900",
  danger: "bg-rose-100 text-rose-900",
  info: "bg-sky-100 text-sky-900",
};

export default function MetricCard({
  title,
  value,
  variant = "neutral",
}: MetricCardProps) {
  return (
    <div
      className={`rounded-3xl p-5 shadow-sm border ${variantStyles[variant]}`}
    >
      <p className="text-sm opacity-80">{title}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
  );
}