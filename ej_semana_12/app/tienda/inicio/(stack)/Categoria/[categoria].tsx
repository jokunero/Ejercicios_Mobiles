import ProductoCard from "@/components/ProductoCard";
import { useTema } from "@/hooks/useTema";
import { Productos } from "@/model/Producto";
import {
  consultarporCategoriaService
} from "@/service/ProductosService";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, View } from "react-native";
import { ActivityIndicator, Icon, Text } from "react-native-paper";

type categoriaPrarams = {
  categoria: string;
};

export default function categoria() {
  const { categoria } = useLocalSearchParams<categoriaPrarams>();
  const [productos, setproductos] = useState<Productos | undefined>(undefined);
  const router = useRouter();
  const tema = useTema();

  function accionCargarProductos() {
    consultarporCategoriaService(categoria)
      .then((pronombre) => setproductos(pronombre))
      .catch((e) => {
        Alert.alert("Error al cargar productos por categoria");
      });
  }

  function accionVerDetalle(id: string) {
    router.push(`/tienda/inicio/detalle/${id}`);
  }

  useEffect(() => {
    accionCargarProductos();
  }, []);

  return (
    <Stack.Screen
      options={{
        title: `${categoria}`,
      }}
    >
      <View style={{ flex: 1, backgroundColor: tema.colors.background }}>
        {productos == undefined ? (
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <ActivityIndicator
              size={"large"}
              color={tema.colors.primary}
            ></ActivityIndicator>
          </View>
        ) : (
          <FlatList
            data={productos}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ProductoCard
                producto={item}
                onPress={() => accionVerDetalle(item.id)}
              ></ProductoCard>
            )}
            contentContainerStyle={{ flexGrow: 1 }}
            ListEmptyComponent={
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Icon size={64} source={"magnify-close"}></Icon>
                <Text variant="titleMedium">No se Encontraron productos</Text>
              </View>
            }
          ></FlatList>
        )}
      </View>
    </Stack.Screen>
  );
}

const styles = StyleSheet.create({});
