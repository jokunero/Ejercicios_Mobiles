import { Calificaciones,Calificacion, Curso, Asignatura } from "../model/model";

export function inicializarCalificaciones(c:Curso):Calificaciones {
    return c.asignaturas.map((a)=>{
        const califi:Calificacion = {asignatura:a,nota:0}
        return califi
    })
}

export function subirnota(Calificaciones:Calificaciones , asignatura:Asignatura):Calificaciones {
    
    return Calificaciones.map((c)=>(c.asignatura === asignatura)?{...c,nota:(c.nota >= 10)?c.nota:c.nota+1}:c)
}

export function bajarnota(Calificaciones:Calificaciones , asignatura:Asignatura):Calificaciones {
    
    return Calificaciones.map((c)=>(c.asignatura === asignatura)?{...c,nota:(c.nota <= 0)?c.nota:c.nota - 1}:c)
}


export function anyadirAsignatura(Calificaciones:Calificaciones,nombreAsignatura:Asignatura):Calificaciones {
    
    if(Calificaciones.find((c)=>c.asignatura === nombreAsignatura)) return Calificaciones
    
    return [...Calificaciones,{asignatura:nombreAsignatura,nota:0}]
}

export function borraAsignatura(Calificaciones:Calificaciones,nombreAsignatura:Asignatura):Calificaciones {
    
    if(Calificaciones.find((c)=>c.asignatura === nombreAsignatura)){
        return Calificaciones.filter((c)=>c.asignatura !== nombreAsignatura)
    }
    
    return Calificaciones
}

export function calcularMedia(calificaciones:Calificaciones):number{
    if(calificaciones.length === 0) return 0

    return Number((calificaciones.reduce((media,calificacion)=>media+calificacion.nota,0)/calificaciones.length).toFixed(2))
}