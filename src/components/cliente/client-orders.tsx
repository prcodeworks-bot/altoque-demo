import type { Pedido } from "@/types/pedido";
import OrderCard from "@/components/pedidos/order-card";

type ClientOrdersProps = {
  pedidos: Pedido[];
};

export default function ClientOrders({ pedidos }: ClientOrdersProps) {
  return (
    <section className="mt-8">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold text-black">Mis pedidos</h2>
        <p className="mt-1 text-sm text-neutral-600">
          Historial y seguimiento de solicitudes recientes.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {pedidos.map((pedido) => (
          <OrderCard key={pedido.id} pedido={pedido} />
        ))}
      </div>
    </section>
  );
}