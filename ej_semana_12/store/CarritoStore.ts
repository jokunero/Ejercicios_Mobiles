import { Carrito, CARRITO_VACIO } from "@/model/Carrito";
import { Producto } from "@/model/Producto";
import { create } from "zustand";

type CarritoStore = {
  carrito: Carrito;
  setCarrito: (nuevoC: Carrito) => void;
  addProducto: (nuevoP: Producto) => void;
  borrarProducto: (idp: string) => void;
  getPrecioCarrito: () => number;
};

export const useCarrito = create<CarritoStore>((set, get) => ({
  carrito: CARRITO_VACIO,
  setCarrito(nuevoC) {
    set({ carrito: nuevoC });
  },
  addProducto(nuevoP) {
    set({
      carrito: {
        ...get().carrito,
        productos: [...get().carrito.productos, nuevoP],
      },
    });
  },
  borrarProducto(idp) {
    set({
      carrito: {
        ...get().carrito,
        productos: [...get().carrito.productos.filter((pro) => pro.id !== idp)],
      },
    });
  },
  getPrecioCarrito() {
    if (get().carrito.productos.length == 0) return 0;
    return get().carrito.productos.reduce(
      (anterior, actual) => anterior + actual.precio,
      0,
    );
  },
}));
