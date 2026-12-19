export type Opinion = {
  id: string;
  productoId: string;
  usuario: string;
  fecha: string;
  texto: string;
  valoracion: number;
};

export type Opiniones = Opinion[];
