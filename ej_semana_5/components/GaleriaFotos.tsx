import { FlatList, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FotoGaleria from './FotoGaleria'

type GaleriaFotosProps = {
    fotos:Array<ImageSourcePropType>
}

export default function GaleriaFotos({fotos}:GaleriaFotosProps) {
  return (
    <View style={{height:300}}>
      <FlatList
      data={fotos}
      keyExtractor={(item,index)=>index.toString()}
      horizontal={true}
      renderItem={({item})=> <FotoGaleria foto={item}></FotoGaleria>}
      >

      </FlatList>
    </View>
  )
}

const styles = StyleSheet.create({})