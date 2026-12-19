import { useTema } from "@/hooks/useTema";
import { GlobalStyle } from "@/styles/GlobalStyles";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Button, Icon, Text } from "react-native-paper";

type mensajeError = {
  respuesta: string;
};

export default function ResultadoError() {
  const { respuesta } = useLocalSearchParams<mensajeError>();
  const tema = useTema();
  const router = useRouter();

  return (
    <View
      style={[
        GlobalStyle.contenedor,
        { alignItems: "center", justifyContent: "space-evenly" },
      ]}
    >
      <View style={{ backgroundColor: "pink", borderRadius: 100, padding: 20 }}>
        <Icon
          size={110}
          source={"close-circle"}
          color={tema.colors.error}
        ></Icon>
      </View>

      <Text variant={"headlineMedium"}>¡ Respuesta incorrecta !</Text>

      <View style={{ gap: 40 }}>
        <Text style={{ textAlign: "center" }} variant="titleMedium">
          La respuesta correcta era:
        </Text>
        <Text style={{ textAlign: "center" }} variant="titleLarge">
          {respuesta}
        </Text>
        <Text variant="bodyLarge">
          ¡No te preocupes!¡Sigue intentandolo y aprende de tu experiencia!
        </Text>
        <Button
          mode="contained"
          buttonColor={tema.colors.primary}
          textColor="white"
          onPress={() => router.back()}
        >
          Siguiente Pregunta
        </Button>
        <Button
          mode="outlined"
          textColor={tema.colors.primary}
          onPress={() => {
            router.back();
            router.back();
          }}
        >
          Cambiar de lugar
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
