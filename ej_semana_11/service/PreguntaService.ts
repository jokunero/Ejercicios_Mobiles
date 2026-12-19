import axios from "axios";

type Mensaje = {
  role: "system" | "user" | "assistant";
  content: string;
};

type Mensajes = Array<Mensaje>;

const mensajes: Mensajes = [
  {
    role: "system",
    content:
      "Eres un generador de preguntas tipo test sobre lugares famosos. Generas preguntas diferentes cada vez",
  },
];

export async function generarPregunta(nombrelugar: string) {
  const prompt: string = `Genera una pregunta de tipo test con 4 opciones sobre el lugar ${nombrelugar}.
                        La respuesta deberá ser un documento json con estos campos:
                        {enunciado,opciones,respuesta_correcta} siendo enunciado el texto de la
                        pregunta, opciones una lista con las posibles respuestas y
                        respuesta_correcta la respuesta correcta. Devuelve exclusivamente un json
                        válido. No utilices bloques Markdown ni añadas explicaciones ni texto
                        adicional`;

  const mensaje: Mensaje = {
    role: "user",
    content: prompt,
  };

  mensajes.push(mensaje);

  const datosenviar = {
    model: "jarvis-coder",
    messages: mensajes,
  };

  const cabeceras = {
    Authorization: "Bearer sk_jarvis_live_6u68A1W1L4RGBOjgKPBndExz9Z-Ws2HN",
    "Content-Type": "application/json",
  };

  console.log("empezar peticion pregunta");

  const url = "https://jarvis.ieshlanz.es/v1/chat/completions";

  const peticion = await axios.post("", datosenviar, { headers: cabeceras });

  console.log(peticion.data);
  console.log(peticion.data.choices[0].message.content);

  mensajes.push({
    role: "assistant",
    content: peticion.data.choices[0].message.content,
  });

  return await JSON.parse(peticion.data.choices[0].message.content);
}
