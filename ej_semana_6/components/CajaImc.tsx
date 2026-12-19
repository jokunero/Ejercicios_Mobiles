import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NIVELES_IMC } from '../service/NivelImcService'
import VisorNivel from './VisorNivel'

type CajaImcProps = {
    idDestacado:number
}

export default function CajaImc({idDestacado}:CajaImcProps) {
  return (
    <View>
      <FlatList
      data={NIVELES_IMC}
      keyExtractor={(item,index)=>item.id.toString()}
      renderItem={({item})=><VisorNivel nivel={item} seleccionado={(item.id == idDestacado)?true:false}></VisorNivel>}
      scrollEnabled={false}
      >

      </FlatList>
    </View>
  )
}

const styles = StyleSheet.create({})