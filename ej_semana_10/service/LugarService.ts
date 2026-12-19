import { LugarCompleto, Lugares } from "@/model/Lugar";
import {
  actualizarLugar,
  borrarLugar,
  cargarLugarCompleto,
  cargarLugares,
  crearLugar,
} from "@/repository/LugarRepository";

export async function cargarLugaresService(): Promise<Lugares> {
  return await cargarLugares();
}

export async function crearLugarService(
  lugar: LugarCompleto,
): Promise<LugarCompleto> {
  if (lugar.nombre === "") throw new Error("El nombre no puede estar vacio");
  return await crearLugar(lugar);
}

export async function cargarLugarCompletoService(
  id: string,
): Promise<LugarCompleto> {
  return await cargarLugarCompleto(id);
}

export async function borrarLugarService(id: string) {
  await borrarLugar(id);
}

export async function actualizarLugarService(
  id: string,
  lugar: LugarCompleto,
): Promise<LugarCompleto> {
  return await actualizarLugar(id, lugar);
}
