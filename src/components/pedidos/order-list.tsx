import type { Pedido } from "@/types/pedido";
import StatusBadge from "@/components/ui/status-badge";
import { getStatusCardColor } from "@/lib/utils";

type OrderListProps = {
  pedidos: Pedido[];
};

export default function OrderList({ pedidos }: OrderListProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
      <div className="border-b border-neutral-200 bg-white px-6 py-4">
        <h2 className="text-lg font-semibold text-black">Pedidos recientes</h2>
      </div>

      <div className="space-y-3 p-4">
        {pedidos.map((pedido) => (
          <div
            key={pedido.id}
            className={`rounded-2xl border p-4 transition hover:shadow-sm ${getStatusCardColor(
              pedido.estado
            )}`}
          >
            <div className="grid gap-3 md:grid-cols-5 md:items-center">
              <div>
                <p className="text-sm text-neutral-600">Pedido</p>
                <p className="font-semibold text-black">#{pedido.id}</p>
              </div>

              <div>
                <p className="text-sm text-neutral-600">Cliente</p>
                <p className="font-medium text-black">{pedido.cliente}</p>
              </div>

              <div>
                <p className="text-sm text-neutral-600">Recorrido</p>
                <p className="text-sm text-black">
                  {pedido.origen} → {pedido.destino}
                </p>
              </div>

              <div>
                <p className="text-sm text-neutral-600">Estado</p>
                <div className="mt-1">
                  <StatusBadge status={pedido.estado} />
                </div>
              </div>

              <div>
                <p className="text-sm text-neutral-600">Pago</p>
                <p className="text-sm font-medium capitalize text-black">
                  {pedido.metodoPago}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}