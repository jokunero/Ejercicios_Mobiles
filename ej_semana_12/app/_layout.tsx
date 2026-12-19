import { useTema } from "@/hooks/useTema";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { PaperProvider } from "react-native-paper";

export default function _layout() {
  const tema = useTema();

  return (
    <PaperProvider theme={tema}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      ></Stack>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({});
