import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Pais } from '../model/Pais'

type VisorPaisProps = {
    pais:Pais
}

export default function VisorPais({pais}:VisorPaisProps) {
  return (
    <View style={styles.contenedorVisorPais}>
        <View style={styles.contenedorBandera}>
            <Image
                source={{uri:`https://flagsapi.com/${pais.country_id}/flat/64.png`}}
                style={{ width: 64, height: 48 }}
                resizeMode="contain">
            </Image>
        </View>
        <View style={styles.columnaTextosPais}>
            <Text style={styles.textoPais}>{pais.nombre}</Text>
            <Text style={styles.textoProbabilidad}>{(pais.probability*100).toFixed(2)} %</Text>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
    contenedorVisorPais: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        marginHorizontal: 16,
        marginVertical: 6,
        borderRadius: 10,
        backgroundColor: '#FFFFFF',
    },
    contenedorBandera: {
        width: 64,
        height: 48,
        backgroundColor: '#EEEEEE',
        borderRadius: 4,
        marginRight: 12,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
    },
    columnaTextosPais: {
        flex: 1,
        flexDirection: 'column',
    },
    textoPais: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333333',
    },
    textoProbabilidad: {
        fontSize: 14,
        color: '#555555',
        marginTop: 2,
    },
})