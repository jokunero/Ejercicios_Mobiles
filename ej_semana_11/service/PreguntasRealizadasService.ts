import {
  PreguntaRealizada,
  PreguntasRealizadas,
} from "@/model/PreguntaRealizada";
import axios from "axios";

const preguntasRealizadas: PreguntasRealizadas = [];

export function registrarPreguntaRealizada(pregunta: PreguntaRealizada) {
  preguntasRealizadas.push(pregunta);
  console.log(preguntasRealizadas);
}

export const MENSAJE_INICIAL: string = `
# &#128161; ¡Bienvenido a Lugares del Mundo!
¡Parece que todavía no has jugado ninguna partida! No te preocupes, estás
a punto de empezar.
Aquí tienes algunos consejos para comenzar:
### &#127919; 1. Atrévete a participar
La mejor forma de aprender es poniendo a prueba tus conocimientos.
### &#129504; 2. No tengas miedo a equivocarte
Cada error es una oportunidad para aprender algo nuevo.
### &#128218; 3. Aprende de las respuestas
Presta atención a las explicaciones y descubre nuevos datos y curiosidades.
### &#128640; 4. Supera tus propios resultados
Intenta mejorar tu puntuación en cada nueva partida.
---
**¡Tu primera partida te está esperando!** &#127942;
¡Demuestra lo que sabes!`;

export async function obtenerConsejo(): Promise<string> {
  if (preguntasRealizadas.length == 0) return MENSAJE_INICIAL;

  const preguntasjson: string[] = preguntasRealizadas.map((p) =>
    JSON.stringify(p),
  );

  const preguntasunidas: string = preguntasjson.join(",");

  const prompt: string = `Te voy a mandar las preguntas que me ha hecho un generador de test y si
        las he respondido bien o mal. Quiero que me digas tu opinión personal, con
        mis puntos fuertes, mis puntos débiles y en qué debo mejorar para
        aprender. No quiero que comentes una por una mis respuestas, solo quiero
        una opinión global y consejos para mejorar. Si no mando las preguntas y
        respuestas, ponme un mensaje motivador para empezar a jugar. Utiliza
        Markdown para estructurar la respuesta: usa títulos, negritas para
        destacar conceptos importantes, listas cuando enumeres consejos, párrafos
        cortos y emojis cuando sea relevante y motivador. No uses tablas. Mis
        respuestas en formato {lugar, pregunta, correcto} son:${preguntasunidas}`;

  const datos = {
    model: "jarvis-coder",
    messages: [
      {
        role: "system",
        content:
          "Eres un experto profesor que da sabios consejos a los estudiantes para mejorar su rendimiento y aprendizaje",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
  };

  const cabeceras = {
    Authorization: "Bearer sk_jarvis_live_6u68A1W1L4RGBOjgKPBndExz9Z-Ws2HN",
    "Content-Type": "application/json",
  };

  const url = "https://jarvis.ieshlanz.es/v1/chat/completions";

  const peticion = await axios.post("", datos, { headers: cabeceras });

  return await peticion.data.choices[0].message.content;
}
