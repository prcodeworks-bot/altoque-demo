import type { Repartidor } from "@/types/repartidor";
import CourierStatusBadge from "@/components/ui/courier-status-badge";

type CourierSummaryCardProps = {
  repartidor: Repartidor;
};

export default function CourierSummaryCard({
  repartidor,
}: CourierSummaryCardProps) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-neutral-500">Repartidor conectado</p>
          <h2 className="mt-1 text-2xl font-semibold text-black">
            {repartidor.nombre}
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Zona: {repartidor.zona} · Tel: {repartidor.telefono}
          </p>
        </div>

        <div>
          <CourierStatusBadge status={repartidor.estado} />
        </div>
      </div>
    </section>
  );
}