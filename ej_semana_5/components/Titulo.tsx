import { ColorValue, StyleSheet, Text, View } from 'react-native'
import React from 'react'

type TituloProps = {
    texto : string,
    Color : ColorValue
}

export default function Titulo({texto , Color}:TituloProps) {
  return (
    <View>
      <Text style={{fontSize:24,fontWeight:"bold",marginVertical:20,color:Color}}>{texto}</Text>
    </View>
  )
}

const styles = StyleSheet.create({})