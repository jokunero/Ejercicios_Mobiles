import { Producto, ProductoCompleto, Productos } from "@/model/Producto";
import axios from "axios";
import { Platform } from "react-native";

const IP = Platform.OS === "android" ? "10.0.2.2" : "localhost";

export async function consultardestacados() {
  const url = `http://${IP}:3000/productos?destacado=true`;

  const datos = await axios.get<Productos>(url);

  return datos.data;
}

export async function consultarPorNombre(nombre: string) {
  const url = `http://${IP}:3000/productos`;

  const datos = await axios.get<Productos>(url, {
    params: {
      nombre_like: nombre,
    },
  });

  return datos.data;
}

export async function consultarporCategoria(cat: string) {
  const url = `http://${IP}:3000/productos`;

  const datos = await axios.get<Productos>(url, {
    params: {
      categoria: cat,
    },
  });

  return datos.data;
}

export async function consultarProducto(id: string) {
  const url = `http://${IP}:3000/productos/${id}`;

  const datos = await axios.get<Producto>(url);

  return datos.data;
}

export async function consultarProductoCompleto(id: string) {
  const url = `http://${IP}:3000/productos/${id}?_embed=caracteristicas&_embed=opiniones`;

  const datos = await axios.get<ProductoCompleto>(url);

  return datos.data;
}
