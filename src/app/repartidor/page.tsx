import AppLayout from "@/components/layout/app-layout";
import { pedidosMock } from "@/data/mock-pedidos";
import { repartidoresMock } from "@/data/mock-repartidores";
import MetricCard from "@/components/ui/metric-card";
import CourierSummaryCard from "@/components/repartidor/courier-summary-card";
import CourierOrders from "@/components/repartidor/courier-orders";

export default function RepartidorPage() {
  const repartidorActivo = repartidoresMock[0];
  const pedidosAsignados = pedidosMock.filter(
    (pedido) => pedido.repartidor === repartidorActivo.nombre
  );

  return (
    <AppLayout
      title="Vista Repartidor"
      subtitle="Gestión de pedidos asignados y estado de entrega."
    >
      <CourierSummaryCard repartidor={repartidorActivo} />

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <MetricCard
          title="Pedidos activos"
          value={pedidosAsignados.length}
          variant="warning"
        />
        <MetricCard title="Entregados hoy" value={4} variant="success" />
        <MetricCard title="Cobros pendientes" value={2} variant="danger" />
      </div>

      <CourierOrders pedidos={pedidosAsignados} />
    </AppLayout>
  );
}

    