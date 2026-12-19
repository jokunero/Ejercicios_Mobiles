import { Caracteristicas } from "./Caracteristica";
import { Opiniones } from "./Opinion";

export type Producto = {
  id: string;
  nombre: string;
  marca: string;
  categoria: string;
  descripcion: string;
  foto: string;
  precio: number;
  destacado: boolean;
  totalOpiniones: number;
  mediaValoraciones: number;
};

export type ProductoCompleto = Producto & {
  caracteristicas: Caracteristicas;
  opiniones: Opiniones;
};

export type Productos = Producto[];
