import { useTema } from "@/hooks/useTema";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { MD3Theme } from "react-native-paper";

export default function _layout() {
  const tema: MD3Theme = useTema();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: tema.colors.primary,
        },
        headerTintColor: "white",
      }}
    >
      <Stack.Screen
        options={{
          title: "Elige un lugar",
        }}
        name="index"
      ></Stack.Screen>
      <Stack.Screen
        options={{
          title: "Correcto",
        }}
        name="ResultadoOK"
      ></Stack.Screen>
      <Stack.Screen
        options={{
          title: "Incorrecto",
          headerStyle: {
            backgroundColor: tema.colors.error,
          },
        }}
        name="ResultadoError"
      ></Stack.Screen>
    </Stack>
  );
}

const styles = StyleSheet.create({});
