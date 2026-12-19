import { Curso, Cursos } from "../model/model";
import { CURSOS } from "../model/model";

export function getCurso(id:string):Curso {
    return CURSOS.find((c)=>c.id === id) ?? {nombre:"no encontrado",id:"no encontrado",asignaturas:[]}
}