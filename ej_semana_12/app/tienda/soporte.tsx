import MensajeChat from "@/components/MensajeChat";
import { useTema } from "@/hooks/useTema";
import { Mensaje, Mensajes } from "@/model/Mensaje";
import { preguntarJarvis } from "@/service/SoporteService";
import { Tabs } from "expo-router";
import { useHeaderHeight } from "expo-router/build/react-navigation/index.js";
import { useRef, useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  StyleSheet,
  View,
} from "react-native";
import { IconButton, Text, TextInput } from "react-native-paper";

export default function soporte() {
  const SALUDO: Mensaje = {
    role: "assistant",
    content:
      "¡Hola! Soy Jarvis, el soporte técnico de PC Piezas. ¿En qué puedo ayudarte?",
  };
  const [texto, setTexto] = useState("");
  const [mensajes, setmensajes] = useState<Mensajes>([SALUDO]);
  const [cargando, setcargando] = useState(false);
  const tema = useTema();
  const lista = useRef<FlatList>(null);

  function accionEnviar() {
    if (texto == "") return;

    const mensaje: Mensaje = {
      role: "user",
      content: texto,
    };

    const listamensaje: Mensajes = [...mensajes, mensaje];

    const tprevio = texto;
    const mensajesprevio: Mensajes = mensajes;

    setTexto("");
    setcargando(true);

    preguntarJarvis(listamensaje)
      .then((mensa) => setmensajes(mensa))
      .catch((e) => {
        Alert.alert("Error al enviar mensaje");
        setTexto(tprevio);
        setmensajes(mensajesprevio);
      })
      .finally(() => {
        setcargando(false);
      });
  }

  function restablecerMensajes() {
    setmensajes([SALUDO]);
  }

  return (
    <>
      <Tabs.Screen
        options={{
          headerStyle: { backgroundColor: tema.colors.primary },
          headerTintColor: "white",
          headerRight(props) {
            return (
              <IconButton
                onPress={() => {
                  Alert.alert("¿Desea iniciar una nueva conversacion?", "", [
                    { text: "si", onPress: () => restablecerMensajes() },
                    { text: "no" },
                  ]);
                }}
                icon={"chat-plus-outline"}
                iconColor="white"
              ></IconButton>
            );
          },
        }}
      ></Tabs.Screen>
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={useHeaderHeight()}
        style={{
          flex: 1,
          paddingHorizontal: 12,
          backgroundColor: tema.colors.background,
        }}
      >
        <FlatList
          data={mensajes}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => <MensajeChat mensaje={item}></MensajeChat>}
          ref={lista}
          onContentSizeChange={() => lista.current?.scrollToEnd()}
        ></FlatList>

        {cargando && <Text variant="labelMedium">Jarvis está escribiendo</Text>}

        <View style={{ paddingVertical: 8, gap: 4 }}>
          <TextInput
            readOnly={cargando}
            style={{ flex: 1 }}
            mode="outlined"
            value={texto}
            onChangeText={setTexto}
            placeholder="Escribe tu consulta"
          ></TextInput>
          <IconButton
            onPress={() => accionEnviar()}
            disabled={cargando}
            icon={"send"}
            mode="contained"
            containerColor={tema.colors.primary}
            iconColor={tema.colors.onPrimary}
          ></IconButton>
        </View>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({});
