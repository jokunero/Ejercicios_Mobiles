import { useTema } from "@/hooks/useTema";
import { useCarrito } from "@/store/CarritoStore";
import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Badge, Icon } from "react-native-paper";

export default function _layout() {
  const tema = useTema();
  const { carrito } = useCarrito();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tema.colors.primary,
        tabBarInactiveTintColor: tema.colors.onSurfaceVariant,
        tabBarStyle: {
          backgroundColor: tema.colors.surface,
          borderTopColor: tema.colors.outline,
        },
      }}
    >
      <Tabs.Screen
        options={{
          tabBarIcon(props) {
            return (
              <Icon
                size={props.size}
                source={"home-outline"}
                color={props.color as string}
              ></Icon>
            );
          },
          title: "Inicio",
        }}
        name="inicio"
      ></Tabs.Screen>
      <Tabs.Screen
        options={{
          tabBarIcon(props) {
            return (
              <View>
                <Icon
                  size={props.size}
                  color={props.color as string}
                  source={"cart-outline"}
                ></Icon>
                {carrito.productos.length > 0 && (
                  <Badge
                    size={16}
                    style={{
                      backgroundColor: tema.colors.tertiary,
                      color: tema.colors.onTertiary,
                      position: "absolute",
                      top: -4,
                      right: -10,
                    }}
                  >
                    {carrito.productos.length}
                  </Badge>
                )}
              </View>
            );
          },
          title: "Carrito",
        }}
        name="carrito"
      ></Tabs.Screen>
      <Tabs.Screen
        options={{
          tabBarIcon(props) {
            return (
              <Icon
                size={props.size}
                color={props.color as string}
                source={"face-agent"}
              ></Icon>
            );
          },
          title: "Soporte técnico",
          headerShown: true,
        }}
        name="soporte"
      ></Tabs.Screen>
    </Tabs>
  );
}

const styles = StyleSheet.create({});
