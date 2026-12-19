import axios from "axios";

export async function consultarNombrePais(codigo:string):Promise<string>{
    const url = `https://api.worldbank.org/v2/es/country/${codigo}?format=json`
    const peticion = await axios.get(url)

    return peticion.data[1][0].name 
}