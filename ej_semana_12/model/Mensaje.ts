export type Mensaje = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type Mensajes = Mensaje[];
