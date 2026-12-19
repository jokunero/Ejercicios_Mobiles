import { LugarCompleto, Lugares } from "@/model/Lugar";
import axios from "axios";
import { Platform } from "react-native";

const IP = Platform.OS === "android" ? "10.0.2.2" : "localhost";

export async function cargarLugares(): Promise<Lugares> {
  const url = `http://${IP}:3000/lugares`;
  const datosraw = await axios.get(url);
  return await datosraw.data;
}

export async function crearLugar(lugar: LugarCompleto): Promise<LugarCompleto> {
  const url = `http://${IP}:3000/lugares`;
  const { id, ...sinid } = lugar;
  const datosraw = await axios.post(url, sinid);
  return await datosraw.data;
}

export async function cargarLugarCompleto(id: string): Promise<LugarCompleto> {
  const url = `http://${IP}:3000/lugares/${id}`;
  const datosraw = await axios.get(url);
  return await datosraw.data;
}

export async function borrarLugar(id: string) {
  const url = `http://${IP}:3000/lugares/${id}`;
  const datosraw = await axios.delete(url);
}

export async function actualizarLugar(
  idacualizar: string,
  lugar: LugarCompleto,
): Promise<LugarCompleto> {
  const url = `http://${IP}:3000/lugares/${idacualizar}`;
  const { id, ...sinid } = lugar;
  console.log("antes de editar ");
  const datosraw = await axios.put(url, sinid);
  console.log(datosraw.data);
  return await datosraw.data;
}
