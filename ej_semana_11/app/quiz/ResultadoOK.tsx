import { useTema } from "@/hooks/useTema";
import { GlobalStyle } from "@/styles/GlobalStyles";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Button, Icon, Text } from "react-native-paper";

export default function ResultadoOK() {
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
        <Icon size={110} source={"trophy"} color={tema.colors.primary}></Icon>
      </View>

      <Text variant={"headlineMedium"}>¡ Respuesta Correcta !</Text>

      <View style={{ gap: 40 }}>
        <Text variant="bodyLarge">
          ¡ Enhorabuena ! Has acertado la pregunta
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
