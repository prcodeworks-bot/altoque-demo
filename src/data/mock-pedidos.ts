import type { Pedido } from "@/types/pedido";

export const pedidosMock: Pedido[] = [
  {
    id: 1001,
    cliente: "Juan Pérez",
    origen: "La Plata Centro",
    destino: "City Bell",
    estado: "nuevo",
    metodoPago: "efectivo",
    total: 2500,
  },
  {
    id: 1002,
    cliente: "Juan Pérez",
    origen: "Tolosa",
    destino: "Gonnet",
    estado: "asignado",
    metodoPago: "billetera",
    total: 3200,
    repartidor: "Lucas Gómez",
  },
  {
    id: 1003,
    cliente: "Juan Pérez",
    origen: "Los Hornos",
    destino: "Centro",
    estado: "en_camino",
    metodoPago: "efectivo",
    total: 1800,
    repartidor: "Pedro Díaz",
  },
  {
    id: 1004,
    cliente: "Juan Pérez",
    origen: "Villa Elisa",
    destino: "Ringuelet",
    estado: "entregado",
    metodoPago: "billetera",
    total: 4100,
    repartidor: "Lucas Gómez",
  },
];