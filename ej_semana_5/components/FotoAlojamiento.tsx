import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'

type FotoAlojamientoProps = {
    foto:ImageSourcePropType
}

export default function FotoAlojamiento({foto}:FotoAlojamientoProps) {
  return (
    <View style={{flex:1,padding:5}}>
        <Image source={foto} resizeMode='cover' style={{height:150,width:"100%",margin:5}}></Image>
    </View>
  )
}

const styles = StyleSheet.create({})