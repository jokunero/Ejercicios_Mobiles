import imcjson from "../data/imc.json"
import { NivelImc } from "../models/Nivelimc"

function esNivel(e:unknown) : e is NivelImc {
    if (typeof e !== "object" || e === null) return false

    const com = e as Record<string,unknown>

    return typeof com.id === "number" && typeof com.categoria === "string"
    && typeof com.extremoInferior === "number" && typeof com.extremoSuperior === "number"
    && typeof com.consejo === "string"  
}

export const NIVELES_IMC :NivelImc[] = imcjson.filter(esNivel)

export function getNivel(imc:number) : NivelImc {
   // console.log(NIVELES_IMC)

    const nivel = NIVELES_IMC.find((e)=> imc > e.extremoInferior && imc < e.extremoSuperior)

    if(nivel === undefined) throw new Error("El valor no ha sido encontrado")

    return nivel 
}