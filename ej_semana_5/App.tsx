import { ImageSourcePropType, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Tema_Claro } from './themes/Temaclaro'
import { Tema_Oscuro } from './themes/TemaOscuro'
import Cabecera from './components/Cabecera'
import Titulo from './components/Titulo'
import FotoGaleria from './components/FotoGaleria'
import GaleriaFotos from './components/GaleriaFotos'
import ImagenRotulada from './components/ImagenRotulada'
import GaleriaRutas from './components/GaleriaRutas'
import GaleriaAlojamientos from './components/GaleriaAlojamientos'

export default function App() {
  const temadispositivo = useColorScheme()
  //console.log(temadispositivo)
  const temaActivo = (temadispositivo === "light")?Tema_Claro:Tema_Oscuro

  const LISTA_ACTIVIDADES :Array<ImageSourcePropType> = [
    require("./assets/actividad1.jpg"),
    require("./assets/actividad2.jpg"),
    require("./assets/actividad3.jpg"),
    require("./assets/actividad4.jpg"),
    require("./assets/actividad5.jpg"),
  ] 

  const RUTAS = {
    "Albaicin":require("./assets/mejores1.jpg"),
    "Sacromonte":require("./assets/mejores2.jpg"),
    "El Centro":require("./assets/mejores3.jpg")
  }

  const LISTA_ALOJAMIENTOS:Array<ImageSourcePropType> = [
    require("./assets/alojamiento1.jpg"),
    require("./assets/alojamiento2.jpg"),
    require("./assets/alojamiento3.jpg"),
    require("./assets/alojamiento4.jpg"),
  ] 

  return (
    <View>
      <ScrollView>
        <Cabecera tema={temadispositivo??"dark"}></Cabecera>

        {/*quitar el color rojo del estilo del contenedor*/}
        <View style={[styles.contenedorSecundario,{backgroundColor:temaActivo.colorFondo}]}>

          <Titulo texto={"Qué hacer en Granada"} Color={temaActivo.colorTitulo}></Titulo>

          <GaleriaFotos fotos={LISTA_ACTIVIDADES}></GaleriaFotos>

          <Titulo texto={"Las mejores rutas"} Color={temaActivo.colorTitulo}></Titulo>

          <GaleriaRutas fotos={RUTAS} color={temaActivo.colorTextoFoto}></GaleriaRutas>

          <Titulo texto={"Los mejores alojamientos"} Color={temaActivo.colorTitulo}></Titulo>

          <GaleriaAlojamientos fotos={LISTA_ALOJAMIENTOS}></GaleriaAlojamientos>

        
        </View>
        
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedorSecundario:{
    padding:15,
    height:"100%"
  }
})
