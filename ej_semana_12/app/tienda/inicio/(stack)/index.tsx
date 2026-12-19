import AnuncioNavidad from "@/components/AnuncioNavidad";
import ProductoCard from "@/components/ProductoCard";
import { ListaProductoSkeleton } from "@/components/ProductoSkeleton";
import { useTema } from "@/hooks/useTema";
import { Producto, Productos } from "@/model/Producto";
import { consultardestacadosService } from "@/service/ProductosService";
import { Tabs, useNavigation, useRouter } from "expo-router";
import { DrawerActions } from "expo-router/build/react-navigation/index.js";
import { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, View } from "react-native";
import { Button, IconButton, Searchbar, Text } from "react-native-paper";

export default function index() {
  const tema = useTema();
  const [texto, setTexto] = useState("");
  const [destacados, setdestacados] = useState<Productos | undefined>(
    undefined,
  );
  const router = useRouter();
  const navigation = useNavigation();

  function mostrarDrawer() {
    navigation.dispatch(DrawerActions.openDrawer());
  }

  function accionCargarDestacados() {
    consultardestacadosService()
      .then((prodes) => setdestacados(prodes))
      .catch((e) => {
        Alert.alert("Error al cargar destacados");
      });
  }

  function accionVerDetalle(prod: Producto) {
    router.push(`/tienda/inicio/detalle/${prod.id}`);
  }

  function accionBuscar() {
    if (texto == "") {
      Alert.alert("Escribe el nombre del producto");
      return;
    }

    router.push(`/tienda/inicio/resultados/${texto}`);
  }

  useEffect(() => {
    accionCargarDestacados();
  }, []);

  /*useEffect(() => {
    console.log(destacados);
  }, [destacados]);*/

  return (
    <>
      <Tabs.Screen
        options={{
          headerRight(props) {
            return (
              <IconButton
                icon={"menu"}
                iconColor="white"
                onPress={() => mostrarDrawer()}
              ></IconButton>
            );
          },
        }}
      ></Tabs.Screen>
      <View style={{ flex: 1, backgroundColor: tema.colors.background }}>
        <View
          style={{
            flexDirection: "row",
            margin: 12,
            gap: 8,
            alignItems: "center",
          }}
        >
          <Searchbar
            style={{ flex: 1 }}
            value={texto}
            placeholder="¿Qué estas buscando?"
            onChangeText={setTexto}
          ></Searchbar>
          <Button onPress={() => accionBuscar()} mode="contained">
            Buscar
          </Button>
        </View>
        <AnuncioNavidad></AnuncioNavidad>

        <Text
          style={{ marginHorizontal: 12, marginVertical: 8 }}
          variant="headlineSmall"
        >
          Productos destacados
        </Text>

        {destacados == undefined ? (
          <ListaProductoSkeleton></ListaProductoSkeleton>
        ) : (
          <FlatList
            data={destacados}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              return (
                <ProductoCard
                  producto={item}
                  onPress={() => accionVerDetalle(item)}
                ></ProductoCard>
              );
            }}
          ></FlatList>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({});
