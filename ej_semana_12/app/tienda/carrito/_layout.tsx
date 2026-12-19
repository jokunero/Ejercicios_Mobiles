import { useTema } from "@/hooks/useTema";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

export default function _layout() {
  const tema = useTema();
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: tema.colors.primary },
        headerTintColor: tema.colors.onPrimary,
      }}
    >
      <Stack.Screen
        options={{
          title: "Carrito",
        }}
        name="index"
      ></Stack.Screen>
    </Stack>
  );
}

const styles = StyleSheet.create({});
