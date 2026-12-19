import { LugarCompleto } from "@/model/Lugar";
import {
  actualizarLugarService,
  crearLugarService,
} from "@/service/LugarService";
import { GlobalStyle } from "@/styles/GlobalStyles";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { Button, TextInput } from "react-native-paper";

type ParametrosRecividosEditar = {
  lugar: string;
};

export default function EditorLugar() {
  const [nombre, setNombre] = useState("");
  const [pais, setPais] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [url, setUrl] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const [lugarEditado, setlugarEditado] = useState<LugarCompleto | undefined>(
    undefined,
  );

  const router = useRouter();

  function aceptar() {
    crearLugarService({
      id: "qwe",
      nombre: nombre,
      ciudad: ciudad,
      descripcion: descripcion,
      foto: url,
      pais: pais,
    })
      .then((item) => {
        console.log(item);
        router.push("/Lugares/index");
      })
      .catch(() => {
        Alert.alert("Ha ocurrido un error de creación", "", [
          { text: "Cerrar" },
        ]);
      });
  }

  function actualizar() {
    if (lugarEditado == undefined) return;

    actualizarLugarService(lugarEditado.id, {
      id: lugarEditado.id,
      nombre,
      ciudad,
      descripcion,
      foto: url,
      pais,
    })
      .then(() => router.back())
      .catch(() => {
        Alert.alert("Ha ocurrido un error al editar", "", [{ text: "Cerrar" }]);
      });
  }
  const { lugar } = useLocalSearchParams<ParametrosRecividosEditar>();

  useEffect(() => {
    if (lugar == undefined) return;
    const lugared: LugarCompleto = JSON.parse(lugar);
    setlugarEditado(lugared);

    setNombre(lugared.nombre);
    setCiudad(lugared.ciudad);
    setDescripcion(lugared.descripcion);
    setPais(lugared.pais);
    setUrl(lugared.foto);
  }, []);

  return (
    <Stack.Screen
      options={{
        title:
          lugarEditado !== undefined
            ? `editando ${lugarEditado.nombre}`
            : "nuevo lugar",
        presentation: lugarEditado !== undefined ? "card" : "formSheet",
      }}
    >
      <View style={GlobalStyle.contenedor}>
        <ScrollView>
          <View style={{ justifyContent: "center", alignItems: "center" }}>
            <Image
              style={[GlobalStyle.imagen, { width: 150, height: 150 }]}
              source={
                url !== ""
                  ? {
                      uri: url,
                    }
                  : require("../../../assets/images/icon.png")
              }
            ></Image>
          </View>

          <View style={{ gap: 20 }}>
            <TextInput
              value={nombre}
              onChangeText={setNombre}
              mode="outlined"
              placeholder="Nombre"
            ></TextInput>
            <TextInput
              value={pais}
              onChangeText={setPais}
              mode="outlined"
              placeholder="País"
            ></TextInput>
            <TextInput
              value={ciudad}
              onChangeText={setCiudad}
              mode="outlined"
              placeholder="Ciudad"
            ></TextInput>
            <TextInput
              value={url}
              onChangeText={setUrl}
              mode="outlined"
              placeholder="Url de la Foto"
            ></TextInput>
            <TextInput
              value={descripcion}
              onChangeText={setDescripcion}
              mode="outlined"
              placeholder="Descripción"
            ></TextInput>
          </View>

          <View style={{ gap: 20, marginTop: 50, marginBottom: 100 }}>
            <Button
              onPress={() => {
                if (lugarEditado == undefined) {
                  aceptar();
                } else {
                  actualizar();
                }
              }}
              mode="contained"
            >
              Aceptar
            </Button>
            <Button
              onPress={() => {
                router.back();
              }}
              mode="outlined"
            >
              Cancelar
            </Button>
          </View>
        </ScrollView>
      </View>
    </Stack.Screen>
  );
}

const styles = StyleSheet.create({});
