import { LugarCompleto } from "@/model/Lugar";
import {
    borrarLugarService,
    cargarLugarCompletoService,
} from "@/service/LugarService";
import { GlobalStyle } from "@/styles/GlobalStyles";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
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
      pathname: "/pages/EditorLugar",
      params: { lugar: JSON.stringify(lugar) },
    });
  }

  useEffect(inicializarLugarCompleto, []);

  return (
    <View style={GlobalStyle.contenedor}>
      {typeof lugar !== "undefined" && (
        <View>
          <Text variant="titleLarge" style={GlobalStyle.titulo}>
            {lugar.nombre}
          </Text>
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

          <View
            style={{
              flexDirection: "row",
              justifyContent: "flex-end",
              alignItems: "center",
              minHeight: 200,
            }}
          >
            <IconButton
              containerColor="#ef4444"
              iconColor="white"
              icon={"delete"}
              onPress={() => borrarBoton()}
            ></IconButton>
            <IconButton
              containerColor="#10b981"
              iconColor="white"
              icon={"edit"}
              onPress={() => botonActualizar()}
            ></IconButton>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({});
