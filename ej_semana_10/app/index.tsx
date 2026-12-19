import TarjetaLugar from "@/components/TarjetaLugar";
import { Lugares } from "@/model/Lugar";
import { cargarLugaresService } from "@/service/LugarService";
import { GlobalStyle } from "@/styles/GlobalStyles";
import { Link, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, View } from "react-native";
import { IconButton, Text } from "react-native-paper";

export default function index() {
  const [listaLugares, setListaLugares] = useState<Lugares>([]);
  const router = useRouter();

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

  useEffect(inicializarListaLugares, []);

  return (
    <View style={GlobalStyle.contenedor}>
      <Text style={GlobalStyle.titulo} variant="titleLarge">
        Lugares del Mundo
      </Text>

      <FlatList
        data={listaLugares}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link style={{ marginBottom: 12 }} href={`./DetalleLugar/${item.id}`}>
            <TarjetaLugar lugar={item}></TarjetaLugar>
          </Link>
        )}
      ></FlatList>

      <IconButton
        icon={"plus"}
        iconColor="white"
        containerColor="#2196F3"
        size={32}
        style={{
          position: "absolute",
          backgroundColor: "#2196F3",
          bottom: 20,
          right: 20,
        }}
        onPress={() => {
          router.push("/pages/EditorLugar");
        }}
      ></IconButton>
    </View>
  );
}

const styles = StyleSheet.create({});
