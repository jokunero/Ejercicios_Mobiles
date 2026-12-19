import { useTema } from "@/hooks/useTema";
import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";
import { Icon, MD3Theme, PaperProvider } from "react-native-paper";

export default function _layout() {
  const tema: MD3Theme = useTema();

  return (
    <PaperProvider theme={tema}>
      <Tabs
        screenOptions={{
          headerShown: false,
          headerStyle: {
            backgroundColor: tema.colors.primary,
          },
          tabBarActiveTintColor: tema.colors.primary,
          tabBarInactiveTintColor: tema.colors.onSurfaceDisabled,
          tabBarStyle: {
            backgroundColor: tema.colors.surface,
            borderTopColor: tema.colors.outlineVariant,
            borderTopWidth: 1,
          },
        }}
      >
        <Tabs.Screen
          options={{
            tabBarIcon(props) {
              return <Icon size={20} source={"earth"}></Icon>;
            },
            title: "Lugares",
          }}
          name="Lugares"
        ></Tabs.Screen>

        <Tabs.Screen
          options={{
            tabBarIcon(props) {
              return <Icon size={20} source={"brain"}></Icon>;
            },
            title: "Búsqueda",
          }}
          name="quiz"
        ></Tabs.Screen>

        <Tabs.Screen
          options={{
            headerShown: true,
            headerStyle: { backgroundColor: "orange" },
            tabBarIcon(props) {
              return <Icon size={20} source={"lightbulb-on-outline"}></Icon>;
            },
          }}
          name="Consejos"
        ></Tabs.Screen>
      </Tabs>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({});
