import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';

type Icono = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

type CuadroTextoProps = {
    icono : Icono,
    placeholder : string,
    value : string,
    onChangeText : (text:string) => void
}

export default function CuadroTexto({icono,onChangeText,placeholder,value}:CuadroTextoProps) {
  return (
    <View style={styles.contenedorCuadroTexto}>
      <MaterialCommunityIcons name={icono} size={24} color={"#1F2937"}></MaterialCommunityIcons>
      <TextInput style={styles.interiorCuadroTexto} placeholder={placeholder} value={value} onChangeText={onChangeText}></TextInput>
    </View>
  )
}

const styles = StyleSheet.create({
    contenedorCuadroTexto:{
        width:"100%",
        flexDirection:"row",
        alignItems:"center",
        borderWidth:1,
        borderColor:"#CCC",
        backgroundColor:"#FFF",
        borderRadius:10,
        paddingHorizontal:16,
        paddingVertical:12,
        fontSize:16,
        marginBottom:16
    },
    interiorCuadroTexto:{
        color:"#1F2937",
        marginLeft:16
    }
})