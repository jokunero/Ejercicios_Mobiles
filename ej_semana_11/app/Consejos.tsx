import { useTema } from "@/hooks/useTema";
import { obtenerConsejo } from "@/service/PreguntasRealizadasService";
import { GlobalStyle } from "@/styles/GlobalStyles";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import Markdown from "react-native-markdown-display";
import { ActivityIndicator } from "react-native-paper";

export default function Consejos() {
  const tema = useTema();
  const [consejo, setconsejo] = useState(``);

  const estiloConsejo = StyleSheet.create({
    body: {
      color: tema.colors.onSurface,
      fontSize: 16,
      lineHeight: 25,
    },
    heading2: {
      color: tema.colors.primary,
      fontSize: 22,
      fontWeight: "bold",
      marginBottom: 12,
    },
    heading3: {
      color: tema.colors.secondary,
      fontSize: 18,
      fontWeight: "bold",
    },
    strong: {
      color: tema.colors.primary,
      fontWeight: "bold",
    },
    bullet_list: {
      marginBottom: 12,
    },
    list_item: {
      marginBottom: 8,
    },
    paragraph: {
      marginBottom: 12,
    },
  });

  function inicializarConsejo() {
    obtenerConsejo()
      .then((consejo) => {
        setconsejo(consejo);
      })
      .catch((Error) => {
        Alert.alert("Error al cargar consejo");
      });
  }

  useFocusEffect(useCallback(inicializarConsejo, []));

  return (
    <View style={GlobalStyle.contenedor}>
      {consejo == "" ? (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator></ActivityIndicator>
        </View>
      ) : (
        <ScrollView>
          <Markdown style={estiloConsejo}>{consejo}</Markdown>
        </ScrollView>
      )}
    </View>
  );
}
