import { Alert, Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Picker } from '@react-native-picker/picker'
import BouncyCheckbox from "react-native-bouncy-checkbox"
import { MaterialIcons } from '@expo/vector-icons'

export default function App() {

  return (
    <SafeAreaView>
      <View>
        <ScrollView>
          <Image source={require("./assets/register_now.png")} resizeMode='contain' style={{width:"100%",height:200}}></Image>
          <View style={styles.contenedorSecundario}>
            
            <View style={styles.contenedorFormulario}>
              <TextInput placeholder='Introduce tu nombre' maxLength={100} style={styles.cuadroTexto}></TextInput>
              <TextInput placeholder='Introduce tus apellidos' maxLength={100} style={styles.cuadroTexto}></TextInput>
              <TextInput placeholder='Introduce tu numero' maxLength={9} keyboardType='number-pad' style={styles.cuadroTexto}></TextInput>          
              <TextInput placeholder='Introduce tu email' keyboardType='email-address' style={styles.cuadroTexto}></TextInput>
              <TextInput placeholder='Introduce tu contraseña' maxLength={12} secureTextEntry={true} style={styles.cuadroTexto}></TextInput>
              <TextInput placeholder='Introduce tus observaciones' multiline={true} numberOfLines={5} maxLength={100} style={[styles.cuadroTexto,{height:100}]}></TextInput>
            
              <View style={styles.contenedorPicker}>
                <Picker style={styles.colorGris}>
                  <Picker.Item label='-- Nivel de estudios --' value={"ne"}/>
                  <Picker.Item label='Secundaria' value={"eso"}/>
                  <Picker.Item label='Bachillerato' value={"bh"}/>
                  <Picker.Item label='Ciclo de FP' value={"fp"}/>
                  <Picker.Item label='Universidad' value={"uni"}/>
                  <Picker.Item label='Sin estudios' value={"nada"}/>
                </Picker>

              </View>

              <Text style={styles.colorGris}>
                  Pulsando el siguiente botón, el usuario se hace responsable de hacer un uso correcto
                  del portal, sin subir contenidos que supongan un incumplimiento de las leyes de
                  protección de datos ni de la propiedad intelectual.
              </Text>

              <BouncyCheckbox size={16} fillColor='red' unFillColor='white' text='He leído y acepto los términos' textStyle={{textDecorationLine:"none"}}></BouncyCheckbox>

              <Pressable onPress={()=>console.log("Botón pulsado")}
              style={({pressed}) =>{
                return (pressed)?styles.estiloBotonPulsado:styles.estiloBoton
              }}>
                <Text style={styles.textoBoton}>Registrar</Text>
              </Pressable>
              
              <Text style={styles.colorGris}>
                Al pulsar el botón sus datos personales serán proporcionados a nuestro proveedor de 
                publicidad, que insertará anuncios de su interés durante el uso de la aplicación. Para
                dejar de ver anuncios, deberá adquirir la versión de pago de la app en la {(Platform.OS === "android")?"Play":"Apple"} Store
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
      <Pressable style={({pressed})=>{
        return (pressed)?[styles.fab, {backgroundColor:"#cc7000"}]:[styles.fab,{backgroundColor:"orange"}]
      }}
      onPress={()=>{
        Alert.alert(
          "Fab Pulsado",
          "",
          [
            {text:"Aceptar",onPress:()=>{console.log("Aceptado")}},
            {text:"Cancelar",onPress:()=>{console.log("Cancelar")}}
          ]
        )
      }}>
        <MaterialIcons style={styles.textoFab} name='share'></MaterialIcons>
      </Pressable>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  estiloImagen:{
    width:"100%",
    height:200
  },
  contenedorSecundario:{
    backgroundColor:"#f5f3f3ff",
    width:"100%",
    padding:12
  },
  contenedorFormulario:{
    backgroundColor:"white",
    padding:20,
    gap:12
  },
  cuadroTexto:{
    paddingVertical:10,
    paddingHorizontal:20,
    borderColor:"#e7e5e5ff",
    borderWidth:1,
    borderRadius:8
  },
  contenedorPicker:{
    borderColor:"#e7e5e5ff",
    borderWidth:1,
    borderRadius:8
  },
  colorGris:{
    color:"#8c8c8c"
  },
  estiloBoton:{
    marginTop:24,
    paddingVertical:16,
    width:150,
    backgroundColor:"#e45151ff",
    borderRadius:25
  },
  textoBoton:{
    color:"white",
    fontWeight:"bold",
    textAlign:"center"
  },
  estiloBotonPulsado:{
    marginTop:24,
    paddingVertical:16,
    width:150,
    backgroundColor:"#c13b3b",
    borderRadius:25
  },
  fab:{
    position:"absolute",
    bottom:40,
    right:30,
    borderRadius:"50%",
    width:56,
    height:56
  },
  textoFab:{
    color:"white",
    fontSize:24,
    margin:"auto"
  }
})