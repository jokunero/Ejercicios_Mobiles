import { Lugares } from "@/model/Lugar";
import { cargarLugaresService } from "@/service/LugarService";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";

export default function index() {
  const [listaLugares, setListaLugares] = useState<Lugares>([]);
  const router = useRouter();
  const pantalla = useWindowDimensions();

  function inicializarListaLugares() {
    cargarLugaresService()
      .then((datos) => {
        setListaLugares(datos);
      })
      .catch((error) => {
        Alert.alert("Ocurrio un Error de recogida de datos", "", [
          { text: "cerrar" },
        ]);
      });
  }

  function comenzarJuego(nombrelugar: string) {
    router.push({
      pathname: "/quiz/Pregunta",
      params: { nombre: nombrelugar },
    });
  }

  useEffect(inicializarListaLugares, []);

  return (
    <View>
      <FlatList
        data={listaLugares}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable onPress={() => comenzarJuego(item.nombre)}>
            <Image
              style={{ width: pantalla.width / 4, height: pantalla.width / 4 }}
              source={{ uri: item.foto }}
            ></Image>
          </Pressable>
        )}
        numColumns={4}
      ></FlatList>
    </View>
  );
}

const styles = StyleSheet.create({});
