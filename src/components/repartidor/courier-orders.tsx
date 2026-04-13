import type { Pedido } from "@/types/pedido";
import CourierOrderCard from "@/components/repartidor/courier-order-card";

type CourierOrdersProps = {
  pedidos: Pedido[];
};

export default function CourierOrders({ pedidos }: CourierOrdersProps) {
  return (
    <section className="mt-8">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold text-black">Pedidos asignados</h2>
        <p className="mt-1 text-sm text-neutral-600">
          Entregas activas para gestionar durante el día.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {pedidos.map((pedido) => (
          <CourierOrderCard key={pedido.id} pedido={pedido} />
        ))}
      </div>
    </section>
  );
}