import { StyleSheet, View } from 'react-native'
import React from 'react'
import { Calificacion } from '../model/model'
import { IconButton, Surface, Text } from 'react-native-paper'

type VisorCalificacionProps = {
    calificacion:Calificacion,
    onPressSubirNota:()=>void,
    onPressBajarNota:()=>void,
    onPressBorrarAsignatura:()=>void
}

export default function VisorCalificacion({calificacion,onPressBajarNota,onPressBorrarAsignatura,onPressSubirNota}:VisorCalificacionProps) {
  return (
    <Surface style={styles.estilosurface}>
        <View style={{flexDirection:"row",alignItems:"center"}}>
            <IconButton onPress={onPressBorrarAsignatura} icon={"delete"} iconColor='gray' size={24}></IconButton>
            <Text variant='titleMedium'>{calificacion.asignatura}</Text>
        </View>

        <View style={{flexDirection:"row",alignItems:"center",gap:10}}>
            <IconButton onPress={onPressBajarNota} size={20} containerColor={"#D32F2F"} iconColor={"white"} icon={"minus"}></IconButton>
            <Text variant='headlineMedium' style={{fontSize:25}}>{calificacion.nota}</Text>
            <IconButton onPress={onPressSubirNota} size={20} containerColor={"#2E7D32"} iconColor={"white"} icon={"plus"}></IconButton>
        </View>
    </Surface>
  )
}

const styles = StyleSheet.create({
    estilosurface:{
        flexDirection:"row",
        alignItems:"center",
        backgroundColor:"#E9EEF3",
        marginVertical:6,
        borderRadius:8,
        justifyContent:"space-between"
    }
})