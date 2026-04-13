import AppLayout from "@/components/layout/app-layout";
import { pedidosMock } from "@/data/mock-pedidos";
import MetricCard from "@/components/ui/metric-card";
import OrderList from "@/components/pedidos/order-list";

export default function AdminPage() {
  return (
    <AppLayout
      title="Panel Admin"
      subtitle="Gestión general de pedidos, repartidores y pagos."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Pedidos nuevos" value={12} variant="neutral" />
        <MetricCard title="En camino" value={7} variant="warning" />
        <MetricCard title="Entregados hoy" value={18} variant="success" />
        <MetricCard title="Pagos pendientes" value={5} variant="danger" />
      </div>

      <div className="mt-8">
        <OrderList pedidos={pedidosMock} />
      </div>
    </AppLayout>
  );
}