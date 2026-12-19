import CabeceraCarrito from "@/components/CabeceraCarrito";
import ProductoItem from "@/components/ProductoItem";
import { useTema } from "@/hooks/useTema";
import { useCarrito } from "@/store/CarritoStore";
import { useRouter } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";
import { Icon, Text } from "react-native-paper";

export default function index() {
  const { carrito, borrarProducto, getPrecioCarrito } = useCarrito();
  const tema = useTema();
  const router = useRouter();

  function accionVerDetalle(id: string) {
    router.push(`/tienda/carrito/detalle/${id}`);
  }

  return (
    <View style={{ flex: 1, backgroundColor: tema.colors.background }}>
      <CabeceraCarrito
        total={getPrecioCarrito()}
        accionComprar={() => {}}
      ></CabeceraCarrito>
      {carrito.productos.length == 0 ? (
        <View>
          <Icon size={64} source={"cart-off"}></Icon>
          <Text>El carrito está vacio</Text>
        </View>
      ) : (
        <FlatList
          data={carrito.productos}
          keyExtractor={(item, index) => `${item}${index}`}
          renderItem={({ item }) => (
            <ProductoItem
              producto={item}
              botonDetallePulsado={() => accionVerDetalle(item.id)}
              botonQuitarPulsado={() => borrarProducto(item.id)}
            ></ProductoItem>
          )}
        ></FlatList>
      )}
    </View>
  );
}

const styles = StyleSheet.create({});
