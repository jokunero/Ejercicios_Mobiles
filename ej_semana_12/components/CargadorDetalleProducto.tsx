import { useTema } from "@/hooks/useTema";
import { ProductoCompleto } from "@/model/Producto";
import { consultarProductoCompletoService } from "@/service/ProductosService";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import DetalleProducto from "./DetalleProducto";
import DetalleProductoSkeleton from "./DetalleProductoSkeleton";

type CargadorDetalleProductoProps = {
  id: string;
};

export default function CargadorDetalleProducto({
  id,
}: CargadorDetalleProductoProps) {
  const [producto, setproducto] = useState<ProductoCompleto | undefined>(
    undefined,
  );

  const tema = useTema();

  function accionCargarProducto() {
    consultarProductoCompletoService(id)
      .then((procompl) => setproducto(procompl))
      .catch((e) => {
        Alert.alert("Error al cargar producto");
      });
  }

  useEffect(() => {
    accionCargarProducto();
  }, []);

  useEffect(() => {
    console.log(producto);
  }, [producto]);

  return (
    <Stack.Screen
      options={{
        title: producto == undefined ? "" : producto.nombre,
      }}
    >
      <View style={{ flex: 1, backgroundColor: tema.colors.background }}>
        {producto == undefined ? (
          <DetalleProductoSkeleton></DetalleProductoSkeleton>
        ) : (
          <DetalleProducto producto={producto}></DetalleProducto>
        )}
      </View>
    </Stack.Screen>
  );
}

const styles = StyleSheet.create({});
