import MenuCaategorias from "@/components/MenuCaategorias";
import { useRouter } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { StyleSheet } from "react-native";

export default function _layout() {
  const router = useRouter();

  return (
    <Drawer
      drawerContent={({ navigation }) => (
        <MenuCaategorias
          onSelect={(categoria) => {
            navigation.closeDrawer();
            router.push(`/tienda/inicio/Categoria/${categoria}`);
          }}
        ></MenuCaategorias>
      )}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Drawer.Screen name="(stack)"></Drawer.Screen>
    </Drawer>
  );
}

const styles = StyleSheet.create({});
