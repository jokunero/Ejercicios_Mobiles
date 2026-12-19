import TarjetaLugar from "@/components/TarjetaLugar";
import { Lugares } from "@/model/Lugar";
import { cargarLugaresService } from "@/service/LugarService";
import { GlobalStyle } from "@/styles/GlobalStyles";
import { Link, Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, View } from "react-native";
import { IconButton } from "react-native-paper";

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
    <Stack.Screen
      options={{
        headerRight(props) {
          return (
            <IconButton
              icon={"plus"}
              size={24}
              iconColor="white"
              onPress={() => router.push("/Lugares/pages/EditorLugar")}
            ></IconButton>
          );
        },
      }}
    >
      <View style={GlobalStyle.contenedor}>
        <FlatList
          data={listaLugares}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Link
              style={{ marginBottom: 12 }}
              href={`./Lugares/DetalleLugar/${item.id}`}
            >
              <TarjetaLugar lugar={item}></TarjetaLugar>
            </Link>
          )}
        ></FlatList>
      </View>
    </Stack.Screen>
  );
}

const styles = StyleSheet.create({});
