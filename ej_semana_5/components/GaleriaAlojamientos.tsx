import { FlatList, ImageSourcePropType, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FotoAlojamiento from './FotoAlojamiento'

type GaleriaAlojamientosProps = {
    fotos:Array<ImageSourcePropType>
}

export default function GaleriaAlojamientos({fotos}:GaleriaAlojamientosProps) {
  return (
    <View style={{width:"100%"}}>
      <FlatList
      data={fotos}
      keyExtractor={(item,index)=>index.toString()}
      renderItem={({item})=><FotoAlojamiento foto={item}></FotoAlojamiento>}
      scrollEnabled={false}
      numColumns={2}
      >

      </FlatList>
    </View>
  )
}

const styles = StyleSheet.create({})