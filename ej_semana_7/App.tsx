import { FlatList, StyleSheet, View } from 'react-native'
import React, { useEffect, useMemo, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FAB, MD3LightTheme, PaperProvider, Portal, Text } from 'react-native-paper'
import CuadroTextoRotulado from './components/CuadroTextoRotulado'
import { CURSOS } from './model/model'
import CursoPicker from './components/CursoPicker'
import { anyadirAsignatura, bajarnota, borraAsignatura, calcularMedia, inicializarCalificaciones, subirnota } from './utils/CalificacionUtils'
import VisorCalificacion from './components/VisorCalificacion'
import FormularioNuevaAsignatura from './components/FormularioNuevaAsignatura'

export default function App() {
    const [nombre,setNombre] = useState("")
    const [apellido,setApellido] = useState("")
    const [curso,setcurso] = useState(CURSOS[0])
    const [calificaciones,setcalificaciones] = useState(inicializarCalificaciones(curso))
    const notaMedia = useMemo(
        ()=>{ return calcularMedia(calificaciones)},
        [calificaciones]
    )
    const [fbAbierto,setfbAbierto] = useState(false)
    const [alertaVisible,setalertaVisible] = useState(false)

    useEffect(()=>{
        setcalificaciones(inicializarCalificaciones(curso))
    },[curso])

    function accionNuevaAsignatura(naa:string) {
        setcalificaciones(anyadirAsignatura(calificaciones,naa))
    }

    return (
    <PaperProvider>
        <SafeAreaView style={styles.contenerdorPrincipal}>
            <Text variant={"titleLarge"} style={{textAlign:"center",fontWeight:"bold"}}>Mis Notas</Text>

            <CuadroTextoRotulado value={nombre} placeholder='Pon tu nombre' rotulo='Nombre' onChangeText={setNombre}></CuadroTextoRotulado>
            <CuadroTextoRotulado value={apellido} placeholder='Pon tu apellido' rotulo='Apellido' onChangeText={setApellido}></CuadroTextoRotulado>

            <CursoPicker rotulo='Curso' onChangeCurso={setcurso} curso={curso}></CursoPicker>

            <FlatList
            data={calificaciones}
            keyExtractor={(item)=>item.asignatura}
            renderItem={({item})=>
                (<VisorCalificacion
                    calificacion={item}
                    onPressBajarNota={()=>setcalificaciones(bajarnota(calificaciones,item.asignatura))}
                    onPressBorrarAsignatura={()=>setcalificaciones(borraAsignatura(calificaciones,item.asignatura))}
                    onPressSubirNota={()=>setcalificaciones(subirnota(calificaciones,item.asignatura))}>
                </VisorCalificacion>)
            }
            >

            </FlatList>

            <Text style={{textAlign:"center"}} variant='titleLarge'>Nota media:{notaMedia}</Text>

            <Portal>
                <FAB.Group open={fbAbierto}
                visible={true}
                icon={(fbAbierto)?"close":"plus"}
                onStateChange={ ({open})=>  setfbAbierto(open)}
                backdropColor='rgba(0,0,0,0.2)'
                onPress={()=> setfbAbierto(false)}
                actions={[
                    {
                        icon:"plus",label:"añadir asignatura",
                        onPress:()=> setalertaVisible(true)
                    },
                    {
                        icon:"delete",label:"Borrar notas",
                        onPress:()=> setcalificaciones(inicializarCalificaciones(curso))
                    }
                ]}
                >

                </FAB.Group>
            </Portal>

            <FormularioNuevaAsignatura
            onPressAceptar={(nuevaa)=>accionNuevaAsignatura(nuevaa)}
            onPressCancelar={()=>setalertaVisible(false)}
            visible={alertaVisible}
            >

            </FormularioNuevaAsignatura>

        </SafeAreaView>
    </PaperProvider>
  )
}

const styles = StyleSheet.create({
    contenerdorPrincipal:{
        flex:1,
        backgroundColor:"#F4F6F8",
        padding:20,
        gap:16
    }
})