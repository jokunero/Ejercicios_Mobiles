import { consultarNationalize } from "../api/NationalizeApi";
import { consultarNombrePais } from "../api/WorldbankApi";
import { getNombreCache, ponerNombrecache } from "../cache/NombresCache";
import { Paises } from "../model/Pais";

export async function obtenerProbabilidades(nombre:string):Promise<Paises> {
    if (nombre === "") throw new Error("El nombre esta vacio");
    
    try {
        const pcache = await getNombreCache(nombre)
        console.log("se encontro en cache")
        return pcache
    } catch (error) {
        console.log("No se encontro en cache : se buscara en api")
    }

    const Paises = await consultarNationalize(nombre)

    console.log("Paises consultados")

    const paisesConNombre = await Promise.all( Paises.map( async (p)=>{
            const nombre = await consultarNombrePais(p.country_id)
            const nuevop = {...p,nombre:nombre}
            return nuevop
        })
    )

    await ponerNombrecache(nombre,paisesConNombre)

    return paisesConNombre 
}