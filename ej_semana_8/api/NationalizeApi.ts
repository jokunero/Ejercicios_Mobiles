import axios from "axios"
import { Paises } from "../model/Pais"

export async function consultarNationalize(nombre:string):Promise<Paises> {
    const url = `https://api.nationalize.io/?name=${nombre}`

    try {
        console.log("incio")
        const respuesta = await axios.get(url)
        
        console.log(respuesta.data)

        if (!Array.isArray(respuesta.data.country)) throw new Error("fallo de array");
        
        console.log(respuesta.data.country)

        return respuesta.data.country
    } catch (error) {
        console.log("a ocurrido un error")
        return []
    }
}