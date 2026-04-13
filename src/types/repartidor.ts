export interface Repartidor {
  id: number;
  nombre: string;
  telefono: string;
  zona: string;
  estado: "activo" | "ocupado" | "offline";
}