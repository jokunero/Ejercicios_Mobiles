import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

type ConsultadorNombreProps ={
    onConsultar:(nombre:string)=>void,
    bloqueado:boolean
}

export default function ConsultadorNombre({onConsultar,bloqueado}:ConsultadorNombreProps) {
    const [nombre,setNombre] = useState("")
  
    return (
    <View style={styles.contenedorConsultador}>
        <TextInput readOnly={bloqueado} value={nombre} onChangeText={setNombre} placeholder='Pon el nombre' style={styles.inputNombre}></TextInput>
        <Pressable disabled={bloqueado} onPress={()=>onConsultar(nombre)} style={({pressed})=>[styles.botonConsultar,pressed && styles.botonConsultarPulsado,bloqueado && {opacity:0.4}]}>
            <Text style={styles.textoBotonConsultar}>Consultar</Text>
        </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
    contenedorConsultador: {
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
    },


  inputNombre: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    fontSize: 16,
    color: '#111827',
  },


  botonConsultar: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 8,
  },


  botonConsultarPulsado: {
    backgroundColor: '#1E40AF',
    opacity: 0.85,
  },


  textoBotonConsultar: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
})