import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="w-full max-w-3xl text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-red-600">
          Demo
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-black md:text-5xl">
          Altoque
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-base text-neutral-600 md:text-lg">
          Plataforma demo para gestión de envíos y diligencias.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Link
            href="/cliente"
            className="rounded-2xl border border-neutral-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-black">Cliente</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Crear pedido, ver seguimiento y revisar pagos.
            </p>
          </Link>

          <Link
            href="/admin"
            className="rounded-2xl border border-neutral-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-black">Admin</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Gestionar pedidos, asignar repartidores y controlar estados.
            </p>
          </Link>

          <Link
            href="/repartidor"
            className="rounded-2xl border border-neutral-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-black">Repartidor</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Ver pedidos asignados y actualizar entregas.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}