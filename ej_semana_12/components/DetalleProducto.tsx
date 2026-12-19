import { reducirProductoCompleto } from "@/helpers/FuncionesAuxiliares";
import { useTema } from "@/hooks/useTema";
import { ProductoCompleto } from "@/model/Producto";
import { useCarrito } from "@/store/CarritoStore";
import { useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Button, SegmentedButtons } from "react-native-paper";
import CabeceraProducto from "./CabeceraProducto";
import OpinionCard from "./OpinionCard";
import TablaCaracteristicas from "./TablaCaracteristicas";

type DetalleProductoProps = {
  producto: ProductoCompleto;
};

type PestanyaActiva = "caracteristicas" | "opiniones";

export default function DetalleProducto({ producto }: DetalleProductoProps) {
  const [pestanyaActiva, setpestanyaActiva] =
    useState<PestanyaActiva>("caracteristicas");
  const tema = useTema();
  const { addProducto } = useCarrito();

  function accionanyadirProducto() {
    if (producto == undefined) return;

    addProducto(reducirProductoCompleto(producto));
    Alert.alert("Producto añadido al carrito");
  }

  return (
    <View style={{ flex: 1, backgroundColor: tema.colors.background }}>
      <ScrollView>
        <Image
          source={{ uri: producto.foto }}
          style={{ height: 200, width: "100%" }}
          resizeMode="contain"
        ></Image>
        <View style={{ padding: 16 }}>
          <CabeceraProducto producto={producto}></CabeceraProducto>
          <SegmentedButtons
            value={pestanyaActiva}
            onValueChange={setpestanyaActiva}
            style={{ marginTop: 8 }}
            buttons={[
              {
                value: "caracteristicas",
                label: "Características",
                icon: "format-list-bulleted",
              },
              {
                value: "opiniones",
                label: `Opiniones(${producto.opiniones.length})`,
                icon: "comment-text-multiple-outline",
              },
            ]}
          ></SegmentedButtons>

          {pestanyaActiva == "caracteristicas" ? (
            <TablaCaracteristicas
              caracteristicas={producto.caracteristicas}
            ></TablaCaracteristicas>
          ) : (
            <FlatList
              data={producto.opiniones}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <OpinionCard opinion={item}></OpinionCard>
              )}
              scrollEnabled={false}
              style={{ marginTop: 10 }}
            ></FlatList>
          )}
        </View>
      </ScrollView>
      <Button
        onPress={() => accionanyadirProducto()}
        mode="contained"
        style={{ margin: 16 }}
        icon={"cart-plus"}
      >
        Añadir al carrito
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({});
