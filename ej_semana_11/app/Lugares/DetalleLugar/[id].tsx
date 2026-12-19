import { useTema } from "@/hooks/useTema";
import { LugarCompleto } from "@/model/Lugar";
import {
  borrarLugarService,
  cargarLugarCompletoService,
} from "@/service/LugarService";
import { GlobalStyle } from "@/styles/GlobalStyles";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { Button, IconButton, Text } from "react-native-paper";

type ParametrosRecividos = {
  id: string;
};

export default function DetalleLugar() {
  const { id } = useLocalSearchParams<ParametrosRecividos>();

  const [lugar, setLugar] = useState<LugarCompleto | undefined>(undefined);
  const router = useRouter();

  function inicializarLugarCompleto() {
    cargarLugarCompletoService(id)
      .then((l) => setLugar(l))
      .catch(() => {
        Alert.alert("Error al cargar lugar completo", "", [{ text: "Cerrar" }]);
      });
  }

  function borrarBoton() {
    Alert.alert(
      "¿Desea continuar?",
      "El lugar borrado no podra ser recuperado",
      [
        {
          text: "Aceptar",
          onPress: () =>
            borrarLugarService(id)
              .then(() => {
                console.log(`id :${id} borrado`);
                router.back();
              })
              .catch(() =>
                Alert.alert("Ha ocurrido un error al borrar", "", [
                  { text: "Cerrar" },
                ]),
              ),
        },
        { text: "Cancelar" },
      ],
    );
  }

  function botonActualizar() {
    router.push({
      pathname: "/Lugares/pages/EditorLugar",
      params: { lugar: JSON.stringify(lugar) },
    });
  }

  useEffect(inicializarLugarCompleto, []);

  return (
    <Stack.Screen
      options={{
        headerTitle(props) {
          return (
            <View>
              <Text
                style={{ color: "white", fontSize: 18, fontWeight: "bold" }}
              >
                {lugar != undefined ? lugar.nombre : ""}
              </Text>
              <Text style={{ color: "#E3F3FD", fontSize: 12 }}>
                {lugar != undefined ? lugar.ciudad : ""},
                {lugar != undefined ? lugar.pais : ""}
              </Text>
            </View>
          );
        },
        headerStyle: { backgroundColor: useTema().colors.primary },

        headerRight(props) {
          return (
            <View style={{ flexDirection: "row" }}>
              <IconButton
                icon={"delete"}
                size={24}
                iconColor="white"
                onPress={() => borrarBoton()}
              ></IconButton>
              <IconButton
                icon={"pencil"}
                size={24}
                iconColor="white"
                onPress={() => botonActualizar()}
              ></IconButton>
            </View>
          );
        },
      }}
    >
      <View style={GlobalStyle.contenedor}>
        {typeof lugar !== "undefined" && (
          <View>
            <Image
              style={GlobalStyle.imagen}
              source={{ uri: lugar.foto }}
            ></Image>
            <Text variant="bodyMedium">{lugar.descripcion}</Text>
            <Button
              style={{ marginTop: 30 }}
              mode="contained"
              onPress={() => router.back()}
            >
              Salir
            </Button>
          </View>
        )}
      </View>
    </Stack.Screen>
  );
}

const styles = StyleSheet.create({});
