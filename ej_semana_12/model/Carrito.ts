import { Productos } from "./Producto";

export type Carrito = {
  productos: Productos;
};

export const CARRITO_VACIO: Carrito = {
  productos: [],
};
