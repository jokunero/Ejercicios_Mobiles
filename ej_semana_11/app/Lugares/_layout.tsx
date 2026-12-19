import { useTema } from "@/hooks/useTema";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { MD3Theme } from "react-native-paper";

export default function _layout() {
  const tema: MD3Theme = useTema();
  return (
    <Stack>
      <Stack.Screen
        options={{
          title: "Lugares del Mundo",
          headerStyle: {
            backgroundColor: tema.colors.primary,
          },
          headerTintColor: "white",
        }}
        name="index"
      ></Stack.Screen>
    </Stack>
  );
}

const styles = StyleSheet.create({});
