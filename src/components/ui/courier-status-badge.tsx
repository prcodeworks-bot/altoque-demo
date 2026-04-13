type CourierStatus = "activo" | "ocupado" | "offline";

type CourierStatusBadgeProps = {
  status: CourierStatus;
};

const labelMap: Record<CourierStatus, string> = {
  activo: "Activo",
  ocupado: "Ocupado",
  offline: "Offline",
};

const classMap: Record<CourierStatus, string> = {
  activo: "bg-green-100 text-green-700",
  ocupado: "bg-amber-100 text-amber-700",
  offline: "bg-neutral-200 text-neutral-700",
};

export default function CourierStatusBadge({
  status,
}: CourierStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${classMap[status]}`}
    >
      {labelMap[status]}
    </span>
  );
}