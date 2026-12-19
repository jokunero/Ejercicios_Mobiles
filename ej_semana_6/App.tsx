import { Modal, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import CuadroTexto from './components/CuadroTexto'
import Boton from './components/Boton'
import { getNivel } from './service/NivelImcService'
import CajaImc from './components/CajaImc'
import Resultado from './components/Resultado'

export default function App() {
  const [Peso,setPeso] = useState("")
  const [Altura,setAltura] = useState("")
  const [Imc,setImc] = useState(-1)

  function calcularimc() :void {
    const comprobar = /^\d+(\.\d{1,2})?$/;

    if (!comprobar.test(Peso) || !comprobar.test(Altura) ) {
      console.log(Peso,Altura)
      console.log("peso o altura incorrecto")
      return
    }

    setImc(Number(Peso) / (Number(Altura)**2) )

    
  }


  return (
    <View style={{flex:1}}>

      {(Imc != -1)?(<Pressable style={styles.overlay} onPress={()=>setImc(-1)}></Pressable>):<></>}

      <View style={styles.contenedorPrincipal}>
        <Text style={styles.Titulo}>Calculadora IMC</Text>

        <CuadroTexto icono={"scale-bathroom"} onChangeText={setPeso} placeholder={"Introduce tu peso en kilos"} value={Peso}></CuadroTexto>

        <CuadroTexto icono={"human-male-height"} onChangeText={setAltura} placeholder={"Introduce tu altura en metros"} value={Altura}></CuadroTexto>

        <Boton texto={"Calcular IMC"} onPress={calcularimc}></Boton>

        
        {(Imc != -1)?
        (<Modal animationType='slide' transparent={true}>
          <Pressable style={styles.pestana} onPress={()=>setImc(-1)}>
            <View >
              <Resultado imc={Imc}></Resultado>
            </View>
          </Pressable>
        </Modal>)
        :<></>}
        
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedorPrincipal:{
    flex:1,
    backgroundColor:"#F0F4F8",
    alignItems:"center",
    padding:20,
    gap:16,
  },
  Titulo:{
    fontSize:28,
    fontWeight:"bold",
    color:"#1F2937",
    marginTop:32,
    marginBottom:16
  },
  overlay: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,0,0,0.5)',
      zIndex: 80,
    },
  pestana: {
      position: 'absolute',
      bottom: 0,
      backgroundColor: '#FFFFFF',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      height: '70%',
      padding: 10,
    },
})