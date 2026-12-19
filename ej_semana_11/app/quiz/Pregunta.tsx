import { useTema } from "@/hooks/useTema";
import { PreguntaRealizada } from "@/model/PreguntaRealizada";
import { PreguntaTest } from "@/model/PreguntaTest";
import { generarPregunta } from "@/service/PreguntaService";
import { registrarPreguntaRealizada } from "@/service/PreguntasRealizadasService";
import { GlobalStyle } from "@/styles/GlobalStyles";
import {
  Stack,
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, View } from "react-native";
import { ActivityIndicator, Button, Text } from "react-native-paper";

type ParametrosRecividosPregunta = {
  nombre: string;
};

function getNombreLugar() {
  const { nombre } = useLocalSearchParams<ParametrosRecividosPregunta>();
  return nombre;
}

//ejemplo de pregunta
const pregunta1: PreguntaTest = {
  enunciado: "¿pregunta de preba?",
  opciones: ["pr1", "pr2", "pr3", "pr4"],
  respuesta_correcta: "pr3",
};

export default function Pregunta() {
  const nombreLugar = getNombreLugar();
  const [pregunta, setPregunta] = useState<PreguntaTest | undefined>(pregunta1);
  const [aciertos, setAciertos] = useState(0);
  const [errores, setErrores] = useState(0);
  const tema = useTema();
  const router = useRouter();

  function inicializarPregunta() {
    //quitar al final
    //setPregunta(undefined);

    generarPregunta(nombreLugar)
      .then((p) => setPregunta(p))
      .catch((m) => {
        Alert.alert("Error al cargar pregunta");
        console.log(m);
      });
  }

  function evaluarRespuesta(respuesta: string) {
    if (pregunta == undefined) return;

    let preguntaRealizada: PreguntaRealizada = {
      pregunta: pregunta.enunciado,
      lugar: nombreLugar,
      correcta: false,
    };

    if (respuesta == pregunta?.respuesta_correcta) {
      setAciertos((anterior) => anterior + 1);
      preguntaRealizada.correcta = true;
      registrarPreguntaRealizada(preguntaRealizada);
      router.push("/quiz/ResultadoOK");
      return;
    }
    setErrores((anterior) => anterior + 1);
    router.push({
      pathname: "/quiz/ResultadoError",
      params: { respuesta: pregunta?.respuesta_correcta },
    });

    registrarPreguntaRealizada(preguntaRealizada);
  }

  useFocusEffect(useCallback(inicializarPregunta, []));

  useEffect(() => {
    console.log(pregunta);
  }, [pregunta]);

  return (
    <Stack.Screen
      options={{
        headerTitle(props) {
          return (
            <View>
              <Text>Preguntas sobre...</Text>
              <Text>{nombreLugar}</Text>
            </View>
          );
        },
      }}
    >
      <View style={GlobalStyle.contenedor}>
        {pregunta == undefined ? (
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
            }}
          >
            <ActivityIndicator
              animating={true}
              size={"large"}
              color={useTema().colors.primary}
            ></ActivityIndicator>
          </View>
        ) : (
          <View style={{ flex: 1, justifyContent: "space-between" }}>
            <View
              style={{
                flexDirection: "row",
                width: "100%",
                justifyContent: "space-between",
                flex: 1,
              }}
            >
              <Text variant="titleMedium">Correctas: {aciertos}</Text>
              <Text variant="titleMedium">Incorrectas: {errores}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ marginBottom: 30 }} variant="titleLarge">
                {pregunta.enunciado}
              </Text>
              <FlatList
                data={pregunta.opciones}
                keyExtractor={(item) => item}
                renderItem={({ item }) => {
                  return (
                    <Button
                      style={{ marginBottom: 20 }}
                      mode="outlined"
                      textColor={tema.colors.primary}
                      onPress={() => evaluarRespuesta(item)}
                    >
                      {item}
                    </Button>
                  );
                }}
              ></FlatList>
            </View>
          </View>
        )}
      </View>
    </Stack.Screen>
  );
}

const styles = StyleSheet.create({});
