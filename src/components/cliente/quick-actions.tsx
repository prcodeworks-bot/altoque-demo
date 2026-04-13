export default function QuickActions() {
  const actions = [
    {
      title: "Nuevo pedido",
      description: "Crear una nueva solicitud de envío o diligencia.",
      color: "from-red-500 to-orange-400",
    },
    {
      title: "Seguir pedido",
      description: "Consultar el estado actual de un pedido activo.",
      color: "from-blue-500 to-indigo-400",
    },
    {
      title: "Mis pagos",
      description: "Revisar pagos realizados y pendientes.",
      color: "from-emerald-500 to-green-400",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {actions.map((action) => (
        <div
          key={action.title}
          className="rounded-3xl bg-white p-6 shadow-sm border border-neutral-200 hover:shadow-md transition"
        >
          {/* 👇 ESTE ES EL BLOQUE QUE PREGUNTÁS */}
          <div
            className={`mb-4 h-2 w-10 rounded-full bg-gradient-to-r ${action.color}`}
          />

          <h2 className="text-lg font-semibold text-black">
            {action.title}
          </h2>

          <p className="mt-2 text-sm text-neutral-600">
            {action.description}
          </p>
        </div>
      ))}
    </div>
  );
}