import AppLayout from "@/components/layout/app-layout";
import { pedidosMock } from "@/data/mock-pedidos";
import QuickActions from "@/components/cliente/quick-actions";
import ClientOrders from "@/components/cliente/client-orders";
import StatusBadge from "@/components/ui/status-badge";
import MetricCard from "@/components/ui/metric-card";

export default function ClientePage() {
  const ultimoPedido = pedidosMock[2];

  return (
    <AppLayout
      title="Hola, Juan"
      subtitle="Gestioná tus envíos y diligencias desde un solo lugar."
    >
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-neutral-500">Pedido destacado</p>
            <h2 className="mt-1 text-2xl font-semibold text-black">
              Pedido #{ultimoPedido.id}
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              {ultimoPedido.origen} → {ultimoPedido.destino}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <StatusBadge status={ultimoPedido.estado} />
            <p className="text-sm text-neutral-600">
              Repartidor: {ultimoPedido.repartidor ?? "Sin asignar"}
            </p>
          </div>
        </div>
      </section>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <MetricCard title="Pedidos activos" value={2} variant="warning" />
        <MetricCard title="Entregados" value={5} variant="success" />
        <MetricCard title="Pagos pendientes" value={1} variant="danger" />
      </div>

      <div className="mt-8">
        <QuickActions />
      </div>

      <ClientOrders pedidos={pedidosMock} />
    </AppLayout>
  );
}