import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { MaterialIcons } from '@expo/vector-icons'
import { useFonts } from 'expo-font'

export default function App() {
  useFonts({
    "Feast":require("./assets/Feast.ttf")
  })
  return (
    <View style={{flex:1}}>


      <View style={styles.toolbar}>

        <View style={{flexDirection:"row", justifyContent:"space-between",alignItems:"center"}}>
          <MaterialIcons name='menu' size={24} color={"white"}></MaterialIcons>
          <Text style={styles.letratoolbar}>DEPORTES</Text>
          <MaterialIcons name='person' size={24} color={"white"}></MaterialIcons>
        </View>

        <ScrollView horizontal={true}>
          <View style={{flexDirection:"row",justifyContent:"space-around",gap:10}}>
            <Text style={styles.botonRedondeado}>Futbol</Text>
            <Text style={styles.botonRedondeado}>Baloncesto</Text>
            <Text style={styles.botonRedondeado}>Tenis</Text>
            <Text style={styles.botonRedondeado}>Formula 1</Text>
            <Text style={styles.botonRedondeado}>NBA</Text>
            <Text style={styles.botonRedondeado}>Otros Deportes</Text>
          </View>
        </ScrollView>

      </View>



      <View style={{flex:1}}>
        <ScrollView>


          <View>
            <Image source={require("./assets/partido1.jpg")}  style={{height:230, width:"100%"}} ></Image>
            <View style={{flexDirection:"row"}}>
              <View style={styles.contenedorIconoTexto}>
                <Image source={require("./assets/granada.png")} style={{width:48,height:48}}></Image>
                <Text style={styles.texto2}>Granada FC</Text>
              </View>

              <View style={{backgroundColor:"#363434",flex:1}}>
                <View style={{padding:10, flexDirection:"row", justifyContent:"center" , alignItems:"center"}}>
                  <Text style={styles.primerMarcador}>2</Text>
                  <Text style={{color:"white",fontSize:32,fontWeight:"bold",width:"50%",textAlign:"center"}}>0</Text>
                </View>
                <View style={{padding:5}}><Text style={{fontWeight:"bold", color:"white",textAlign:"center"}}>FINALIZADO</Text></View>
              </View>

              <View style={styles.contenedorIconoTexto}>
                <Image source={require("./assets/deportivo.png")} style={{width:48,height:48}}></Image>
                <Text style={styles.texto2}>Deportivo</Text>
              </View>
            </View>

            <View>
              <Text style={{fontSize:25,padding:10}}>Granada vuelve a los puestos de ascenso</Text>
            </View>

          </View>


          <View>
            <Image source={require("./assets/partido2.jpg")}  style={{height:230, width:"100%"}} ></Image>
            <View style={{flexDirection:"row"}}>
              <View style={styles.contenedorIconoTexto}>
                <Image source={require("./assets/sevilla.png")} style={{width:48,height:48}}></Image>
                <Text style={styles.texto2}>Sevilla</Text>
              </View>

              <View style={{backgroundColor:"#e21818",flex:1}}>
                <View style={{padding:10, flexDirection:"row", justifyContent:"center" , alignItems:"center"}}>
                  <Text style={styles.primerMarcador}>0</Text>
                  <Text style={{color:"white",fontSize:32,fontWeight:"bold",width:"50%",textAlign:"center"}}>0</Text>
                </View>
                <View style={{padding:5, backgroundColor:"#ce0000"}}><Text style={{fontWeight:"bold", color:"white",textAlign:"center"}}>EN JUEGO</Text></View>
              </View>

              <View style={styles.contenedorIconoTexto}>
                <Image source={require("./assets/betis.png")} style={{width:48,height:48}}></Image>
                <Text style={styles.texto2}>Betis</Text>
              </View>
            </View>

            <View>
              <Text style={{fontSize:25,padding:10}}>Sin goles en el derby sevillano</Text>
            </View>

          </View>


          <View>
            <Image source={require("./assets/partido3.jpg")}  style={{height:230, width:"100%"}} ></Image>
            <View style={{flexDirection:"row"}}>
              <View style={styles.contenedorIconoTexto}>
                <Image source={require("./assets/valladolid.png")} style={{width:48,height:48}}></Image>
                <Text style={styles.texto2}>Valladolid</Text>
              </View>

              <View style={{backgroundColor:"#e21818",flex:1}}>
                <View style={{padding:10, flexDirection:"row", justifyContent:"center" , alignItems:"center"}}>
                  <Text style={styles.primerMarcador}>5</Text>
                  <Text style={{color:"white",fontSize:32,fontWeight:"bold",width:"50%",textAlign:"center"}}>4</Text>
                </View>
                <View style={{padding:5, backgroundColor:"#ce0000"}}><Text style={{fontWeight:"bold", color:"white",textAlign:"center"}}>EN JUEGO</Text></View>
              </View>

              <View style={styles.contenedorIconoTexto}>
                <Image source={require("./assets/getafe.png")} style={{width:48,height:48}}></Image>
                <Text style={styles.texto2}>Getafe</Text>
              </View>
            </View>


            <View>
              <Text style={{fontSize:25,padding:10}}>Partidazo con muchos goles en Pucela</Text>
            </View>

          </View>

        </ScrollView>
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  toolbar:{
    backgroundColor:"#e21818",
    paddingHorizontal:20,
    paddingTop:40,
    paddingBottom:20,
    gap:10
  },
  letratoolbar:{
    fontFamily:"Feast",
    color:"white",
    fontSize:45
  },
  botonRedondeado:{
    color:"white",
    borderWidth:1,
    borderColor:"white",
    paddingHorizontal:10,
    paddingVertical:5,
    borderRadius:20
  },
  contenedorIconoTexto:{
    backgroundColor:"#f2f2f2",
    padding:10,
    flex:1,
    justifyContent:"center",
    alignItems:"center"
  },
  texto2:{
    color:"#adadad",
    fontSize:14,
    fontWeight:"bold"
  },
  primerMarcador:{
    color:"white",
    fontSize:32,
    fontWeight:"bold",
    width:"50%",
    textAlign:"center",
    borderRightColor:"white",
    borderRightWidth:1
  }
})
