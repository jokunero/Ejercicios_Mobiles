import { Opiniones } from "@/model/Opinion";
import { Producto, ProductoCompleto } from "@/model/Producto";

export function calcularMedia(lista: number[]): number {
  if (lista.length == 0) return 0;

  return (
    lista.reduce((anterior, actual) => anterior + actual, 0) / lista.length
  );
}

export function calcularMediaValoraciones(lista: Opiniones): number {
  const valoraciones = lista.map((op) => op.valoracion);

  return calcularMedia(valoraciones);
}

export function reducirProductoCompleto(
  productocompleto: ProductoCompleto,
): Producto {
  const { caracteristicas, opiniones, ...producto } = productocompleto;
  return {
    ...producto,
    totalOpiniones: opiniones.length,
    mediaValoraciones: calcularMedia(opiniones.map((op) => op.valoracion)),
  };
}
