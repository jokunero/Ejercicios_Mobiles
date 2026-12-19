import { ColorValue, ImageBackground, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useFonts } from 'expo-font'

type ImagenRotuladaProps = {
    foto : ImageSourcePropType,
    texto:string,
    color:ColorValue    
}

export default function ImagenRotulada({foto,texto,color}:ImagenRotuladaProps) {
    useFonts({
        "BebasNeue":require("../assets/BebasNeue-Regular.ttf")
    })
  
    return (
    <ImageBackground source={foto} style={{width:"100%", height:200,marginVertical:5,flex:1,justifyContent:"center",alignItems:"center"}}>
        <Text style={[styles.titulo,{color:color}]}>{texto}</Text>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
    titulo:{
        fontFamily:"BebasNeue",
        fontSize:48,
        textShadowColor:"#000",
        textShadowOffset:{
            width:0,
            height:3
        },
        textShadowRadius:4.65,
        elevation:6
    }
})