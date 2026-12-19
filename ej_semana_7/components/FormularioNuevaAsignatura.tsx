import { StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import { Button, Dialog, Icon, Portal, Text, TextInput } from 'react-native-paper'

type FormularioNuevaAsignaturaProps = {
    visible:boolean
    onPressAceptar:(nombre:string)=>void,
    onPressCancelar:()=>void
}

export default function FormularioNuevaAsignatura({onPressAceptar,onPressCancelar,visible}:FormularioNuevaAsignaturaProps) {
    const [nombreAsignatura,setnombreAsignatura] = useState("")
  
    return (
    <Portal>
        <Dialog
            visible={visible}
            onDismiss={onPressCancelar}
        >
            <Dialog.Icon icon={"book-open-variant"}></Dialog.Icon>
            <Dialog.Title><Text>Nueva asignatura</Text></Dialog.Title>

            <Dialog.Content>
                <Text variant='bodyMedium'>Introduce el nombre de la 
                    asignatura que quieres añadir
                </Text>
                <TextInput left={<Icon color='blue' size={20} source={"book-education-outline"}></Icon>}
                placeholder='Nombre de la asignatura' value={nombreAsignatura} onChangeText={setnombreAsignatura}
                >

                </TextInput>
            </Dialog.Content>

            <Dialog.Actions>
                <Button mode='text' onPress={onPressCancelar}>Cancelar</Button>
                <Button mode='contained' icon={"check"} onPress={()=>{
                    onPressAceptar(nombreAsignatura)
                    onPressCancelar()    
                }
                    }>Aceptar</Button>
            </Dialog.Actions>

        </Dialog>
    </Portal>
  )
}

const styles = StyleSheet.create({})