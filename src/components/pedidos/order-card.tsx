import type { Pedido } from "@/types/pedido";
import StatusBadge from "@/components/ui/status-badge";
import { getStatusCardColor } from "@/lib/utils";

type OrderCardProps = {
  pedido: Pedido;
};

export default function OrderCard({ pedido }: OrderCardProps) {
  return (
    <div
      className={`rounded-3xl border p-5 shadow-sm transition hover:shadow-md ${getStatusCardColor(
        pedido.estado
      )}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-neutral-600">Pedido #{pedido.id}</p>
          <p className="mt-1 text-lg font-semibold text-black">{pedido.destino}</p>
        </div>

        <StatusBadge status={pedido.estado} />
      </div>

      <div className="mt-4 space-y-2 text-sm text-neutral-800">
        <p>
          <span className="font-medium text-black">Origen:</span> {pedido.origen}
        </p>
        <p>
          <span className="font-medium text-black">Destino:</span> {pedido.destino}
        </p>
        <p>
          <span className="font-medium text-black">Pago:</span> {pedido.metodoPago}
        </p>
        <p>
          <span className="font-medium text-black">Total:</span> ${pedido.total}
        </p>
        {pedido.repartidor ? (
          <p>
            <span className="font-medium text-black">Repartidor:</span>{" "}
            {pedido.repartidor}
          </p>
        ) : null}
      </div>
    </div>
  );
}