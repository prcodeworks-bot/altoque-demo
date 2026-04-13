import type { Repartidor } from "@/types/repartidor";

export const repartidoresMock: Repartidor[] = [
  {
    id: 1,
    nombre: "Lucas Gómez",
    telefono: "2215551234",
    zona: "Centro",
    estado: "activo",
  },
  {
    id: 2,
    nombre: "Pedro Díaz",
    telefono: "2215555678",
    zona: "Zona Norte",
    estado: "ocupado",
  },
  {
    id: 3,
    nombre: "Matías Ruiz",
    telefono: "2215559012",
    zona: "Zona Sur",
    estado: "offline",
  },
];