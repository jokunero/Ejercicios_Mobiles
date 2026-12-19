import datosCursos from "../data/asignaturas.json" with {type:"json"}
const DatosCursoRaw = datosCursos


export type Asignatura = string
export type Asignaturas = Asignatura[]
export type Curso = {
    id:string,
    nombre:string,
    asignaturas:Asignaturas
}
export type Cursos = Curso[]
export type Calificacion = {
    asignatura:Asignatura,
    nota:number
}
export type Calificaciones = Calificacion[]
export type Boletin = {
    nombre:string,
    apellidos:string,
    nombreCurso:string,
    calificaciones:Calificaciones
}

function esCurso(c:unknown):c is Curso {
    
    if(typeof c !== "object" || c === null) return false
    
    const re = c as Record<string,unknown>

    if(!Array.isArray(re.asignaturas)) return false

    return typeof re.id === "string" && typeof re.nombre === "string"
}

export const CURSOS:Cursos = DatosCursoRaw.filter(esCurso)

//console.log(CURSOS)