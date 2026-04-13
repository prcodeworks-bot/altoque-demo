type StatusBadgeProps = {
  status:
    | "nuevo"
    | "recibido"
    | "asignado"
    | "en_camino"
    | "entregado"
    | "cancelado";
};

const statusMap = {
  nuevo: "Nuevo",
  recibido: "Recibido",
  asignado: "Asignado",
  en_camino: "En camino",
  entregado: "Entregado",
  cancelado: "Cancelado",
};

const statusClasses = {
  nuevo: "bg-neutral-100 text-neutral-700",
  recibido: "bg-blue-100 text-blue-700",
  asignado: "bg-violet-100 text-violet-700",
  en_camino: "bg-amber-100 text-amber-700",
  entregado: "bg-green-100 text-green-700",
  cancelado: "bg-red-100 text-red-700",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[status]}`}
    >
      {statusMap[status]}
    </span>
  );
}