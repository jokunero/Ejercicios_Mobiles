import {
  consultardestacados,
  consultarporCategoria,
  consultarPorNombre,
  consultarProducto,
  consultarProductoCompleto,
} from "@/repository/ProductosRepository";

export async function consultardestacadosService() {
  return await consultardestacados();
}

export async function consultarPorNombreService(nombre: string) {
  if (nombre == "") throw new Error("El nombre tiene que estar relleno");

  return await consultarPorNombre(nombre);
}

export async function consultarporCategoriaService(cat: string) {
  return await consultarporCategoria(cat);
}

export async function consultarProductoService(id: string) {
  return await consultarProducto(id);
}

export async function consultarProductoCompletoService(id: string) {
  return await consultarProductoCompleto(id);
}

const ICONOS: Record<string, string> = {
  Procesadores: "cpu-64-bit",
  "Tarjetas gráficas": "expansion-card",
  Memorias: "memory",
  Almacenamiento: "harddisk",
  Monitores: "monitor",
  Periféricos: "keyboard",
  Portátiles: "laptop",
};

export function getCategorias(): string[] {
  return Object.keys(ICONOS);
}

export function getIconoCategoria(nombre: string) {
  if (ICONOS[nombre] == undefined) return "plus";

  return ICONOS[nombre];
}

export default {
  getCategorias,
  getIconoCategoria,
  consultarPorNombreService,
  consultarProductoCompletoService,
  consultardestacadosService,
  consultarporCategoriaService,
  consultarProductoService,
};
