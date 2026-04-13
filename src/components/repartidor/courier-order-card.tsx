import type { Pedido } from "@/types/pedido";
import StatusBadge from "@/components/ui/status-badge";
import { getStatusCardColor } from "@/lib/utils";

type CourierOrderCardProps = {
  pedido: Pedido;
};

export default function CourierOrderCard({
  pedido,
}: CourierOrderCardProps) {
  return (
    <div
      className={`rounded-3xl border p-5 shadow-sm transition hover:shadow-md ${getStatusCardColor(
        pedido.estado
      )}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-neutral-600">Pedido #{pedido.id}</p>
          <p className="mt-1 text-lg font-semibold text-black">
            {pedido.origen} → {pedido.destino}
          </p>
        </div>

        <StatusBadge status={pedido.estado} />
      </div>

      <div className="mt-4 space-y-2 text-sm text-neutral-800">
        <p>
          <span className="font-medium text-black">Cliente:</span> {pedido.cliente}
        </p>
        <p>
          <span className="font-medium text-black">Pago:</span> {pedido.metodoPago}
        </p>
        <p>
          <span className="font-medium text-black">Total:</span> ${pedido.total}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white transition hover:opacity-90">
          Ver detalle
        </button>
        <button className="rounded-xl border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-neutral-50">
          Marcar en camino
        </button>
      </div>
    </div>
  );
}