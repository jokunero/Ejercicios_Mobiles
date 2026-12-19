import AsyncStorage from "@react-native-async-storage/async-storage";
import { Paises } from "../model/Pais";

export async function ponerNombrecache(nombre:string,paises:Paises) {
    const jsonpaises = JSON.stringify(paises)

    AsyncStorage.setItem(nombre,jsonpaises)
    .then(()=>console.log(`Datos de ${nombre} guardados`))
    .catch(()=> console.log("Error al guardar datos"))
}

export async function getNombreCache(nombre:string) : Promise<Paises> {
    const valor = await AsyncStorage.getItem(nombre)

    if(valor === null)throw new Error("No se encuentro el nombre");
   
    return JSON.parse(valor)
}