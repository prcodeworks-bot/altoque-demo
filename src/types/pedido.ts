export type EstadoPedido =
  | "nuevo"
  | "recibido"
  | "asignado"
  | "en_camino"
  | "entregado"
  | "cancelado";

export type MetodoPago = "efectivo" | "billetera";

export interface Pedido {
  id: number;
  cliente: string;
  origen: string;
  destino: string;
  estado: EstadoPedido;
  metodoPago: MetodoPago;
  total: number;
  repartidor?: string;
}