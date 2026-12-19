import { Mensaje, Mensajes } from "@/model/Mensaje";
import axios from "axios";

export const MENSAJE_SISTEMA: Mensaje = {
  role: "system",
  content:
    "Eres el asistente de soporte técnico de PC Piezas, una tienda de productos informáticos. Ayudas a los clientes a resolver problemas con su ordenador y a elegir componentes. Responde siempre en español, de forma breve, amable y clara. No utilices Markdown. Si te preguntan por algo que no tenga que ver con la informática, indica amablemente que no puedes ayudar en ese tema.",
};

export async function preguntarJarvis(
  conversacion: Mensajes,
): Promise<Mensajes> {
  const men = {
    model: "jarvis-coder",
    messages: [MENSAJE_SISTEMA, ...conversacion],
  };

  const cabeceras = {
    Authorization: "Bearer sk_jarvis_live_6u68A1W1L4RGBOjgKPBndExz9Z-Ws2HN",
    "Content-type": "application/json",
  };

  const datos = await axios.post(
    "https://jarvis.ieshlanz.es/v1/chat/completions",
    men,
    { params: cabeceras },
  );

  return [...conversacion, datos.data.choices[0].message.content];
}
