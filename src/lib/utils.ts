export function getStatusCardColor(status: string) {
  switch (status) {
    case "nuevo":
      return "bg-slate-100 border-slate-200";
    case "recibido":
      return "bg-sky-100 border-sky-200";
    case "asignado":
      return "bg-violet-100 border-violet-200";
    case "en_camino":
      return "bg-amber-100 border-amber-200";
    case "entregado":
      return "bg-emerald-100 border-emerald-200";
    case "cancelado":
      return "bg-rose-100 border-rose-200";
    default:
      return "bg-white border-neutral-200";
  }
}