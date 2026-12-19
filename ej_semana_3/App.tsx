import { StyleSheet, View ,ScrollView, useColorScheme} from 'react-native'
import React from 'react'
import { Appbar, Avatar, Badge, Button, Card, Chip, Divider, FAB, List, MD3LightTheme, PaperProvider, ProgressBar, Searchbar, SegmentedButtons, Surface, Text, TextInput, useTheme } from 'react-native-paper'
import { temaClaro } from './themes/TemaClaro'
import { temaOscuro } from './themes/TemaOscuro'

export function getRootComponent() {
  const temaDispositivo = useColorScheme()

  return(
    <PaperProvider theme={(temaDispositivo === "light")?temaClaro:temaOscuro}>
      <App></App>
    </PaperProvider>
  )
}

export default function App() {
  const tema = useTheme()
  

  return (
    <View style={{height:"100%",backgroundColor:tema.colors.background}}>
      <Appbar.Header elevated={true} style={{backgroundColor:tema.colors.primary}}>
        
        <Appbar.Action icon={"menu"} iconColor={tema.colors.onPrimary}></Appbar.Action>
        <Appbar.Content title={"Escursiones Roberto"} titleStyle={{color:tema.colors.onPrimary,fontWeight:"bold"}}></Appbar.Content>
        <Appbar.Action icon={"bell-outline"} iconColor={tema.colors.onPrimary}></Appbar.Action>
        <Avatar.Icon icon={"account"} size={36} style={{marginRight:12,backgroundColor:tema.colors.secondary}}></Avatar.Icon>

      </Appbar.Header>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.contenedorInformacion}>

          <Searchbar
            placeholder={"Buscar ofertas"}
            iconColor={tema.colors.onSurface}
            placeholderTextColor={tema.colors.onSurfaceVariant}
            inputStyle={{color:tema.colors.onSurface}}
            style={[styles.searchBar , {backgroundColor:tema.colors.background,borderColor:tema.colors.outline}]}
            >

          </Searchbar>
          
          <SegmentedButtons
          buttons={[
            {
              value:"home",
              label:"Inicio",
              icon:"home-outline"
            },
            {
              value:"ofertas",
              label:"Ofertas",
              icon:"chart-line"
            },
            {
              value:"settings",
              label:"Ajustes",
              icon:"cog-outline"
            }
          ]}
          value={"ofertas"}
          style={{marginTop:8}}
          >

          </SegmentedButtons>

          <Card mode={"elevated"} elevation={2} style={{marginTop:8,backgroundColor:tema.colors.surface}}>
            
            <Card.Cover source={require("./assets/alhambra.jpg")}></Card.Cover>
            <Card.Title
            title={"Visita la alhambra"}
            subtitle={"Granada, España"}
            left={()=><Avatar.Icon icon={"castle"} size={42} style={{backgroundColor:tema.colors.primaryContainer}}></Avatar.Icon>}
            //preguntar lo de props de card title
            right={()=><Badge style={{marginRight:16}}>Alta Demanda</Badge>}
            
            >
            </Card.Title>

            <Card.Content>
              <Text variant={"bodyMedium"}>
                La Alhambra es un conjunto monumental de origen nazarí situado en Granada, reconocido por
                su impresionante arquitectura, jardines y palacios
              </Text>

              <View style={styles.fila}>
                <Chip icon={"check-circle"}>Activo</Chip>
                <Chip icon={"calendar"}>Fechas libres</Chip>
                <Chip icon={"star-outline"}>Favorito</Chip>
              </View>

              <Text variant={"labelMedium"} style={{marginTop:20}}>Plazas libres</Text>

              <ProgressBar progress={0.72} color={tema.colors.primary} style={{marginTop:8}}></ProgressBar>

              <Card.Actions>
                <Button>Cancelar</Button>
                <Button>Abrir</Button>
              </Card.Actions>

            </Card.Content>


          </Card>

          <Surface elevation={2} style={{marginTop:8,backgroundColor:tema.colors.surface,borderRadius:tema.roundness}}>
            <List.Item title={"Notificaciones"} description={"Recivir avisos de nuevas ofertas"}
            left={()=><List.Icon style={{marginLeft:8}} icon={"bell-outline"}></List.Icon>}
            >

            </List.Item>

            <Divider></Divider>

            <List.Item title={"tema"} description={"cambiar el tema de colores de la app"}
            left={()=><List.Icon style={{marginLeft:8}} icon={"palette-outline"}></List.Icon>}
            >

            </List.Item>

          </Surface>

          <TextInput mode={"outlined"} label={"Presupuesto disponible"} style={{marginTop:8}}
          left={<TextInput.Icon icon={"cash"}></TextInput.Icon>}
          right={<TextInput.Icon icon={"currency-eur"}></TextInput.Icon>}
          >

          </TextInput>

          <Button mode={"contained-tonal"} icon={"tag-outline"}>Mostrar ofertas</Button>

        </View>
      </ScrollView>

      <FAB icon={"plus"} label={"Nuevo"} color={tema.colors.primary} style={[styles.fab,{backgroundColor:tema.colors.onPrimary}]}></FAB>

    </View>
  )
}

const styles = StyleSheet.create({
  contenedorInformacion:{
    padding:16,
    paddingBottom:100,
    gap:16
  },
  searchBar:{
    marginTop:8,
    borderRadius:16,
    borderWidth:1
  },
  fila:{
    flexDirection:"row",
    gap:8,
    marginTop:16
  },
  fab:{
    position:"absolute",
    right:16,
    bottom:16
  }
})
