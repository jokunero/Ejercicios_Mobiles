import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ConsultadorNombre from './components/ConsultadorNombre';
import { useEffect, useState } from 'react';
import { Paises } from './model/Pais';
import { obtenerProbabilidades } from './service/NombresService';
import VisorPais from './components/VisorPais';
import { consultarNombrePais } from './api/WorldbankApi';

export default function App() {
  const [Paises,setPaises] = useState<Paises>([
    {
      "country_id": "ES",
      "probability": 0.193128,
      nombre:"España"
    },
    {
      "country_id": "CO",
      "probability": 0.134541,
      nombre:"Colombia"
    },
    {
      "country_id": "MX",
      "probability": 0.129048,
      nombre:"Mexico"
    },
    {
      "country_id": "AR",
      "probability": 0.075535,
      nombre:"Argentina"
    },
    {
      "country_id": "CL",
      "probability": 0.073005,
      nombre:"Cloca"
    }
  ])

  const [cargando,setCargando] = useState(false)
  
  function accionConsultarNombre(nombre:string) {
    setCargando(true)

    obtenerProbabilidades(nombre)
    .then((respuesta)=>{
      //console.log("La respuesta es :")
      //console.log(respuesta)
      setPaises(respuesta)
    })
    .catch((error)=>console.log(error))
    .finally(()=>setCargando(false))
  }



  return (
    <SafeAreaView style={styles.contenedorPrincipal}>
      <ConsultadorNombre bloqueado={cargando} onConsultar={accionConsultarNombre}></ConsultadorNombre>
    
      {cargando && <ActivityIndicator size={"large"}></ActivityIndicator>}

      {cargando==false &&(<FlatList
      data={Paises}
      keyExtractor={(item)=>item.country_id}
      renderItem={({item})=><VisorPais pais={item}></VisorPais>}
      ListEmptyComponent={<Text>No se encontraron Paises</Text>}
      >

      </FlatList>)}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
});
