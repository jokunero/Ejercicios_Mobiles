import { useTema } from "@/hooks/useTema";
import { getCategorias, getIconoCategoria } from "@/service/ProductosService";
import { FlatList, StyleSheet, View } from "react-native";
import { Drawer, Text } from "react-native-paper";

type MenuCaategoriasProps = {
  onSelect: (categoria: string) => void;
};

export default function MenuCaategorias({ onSelect }: MenuCaategoriasProps) {
  const tema = useTema();

  return (
    <View style={{ flex: 1, marginTop: 80 }}>
      <FlatList
        data={getCategorias()}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Drawer.Item
            label={item}
            icon={getIconoCategoria(item)}
            onPress={() => onSelect(item)}
          ></Drawer.Item>
        )}
        ListHeaderComponent={
          <Text
            variant="titleMedium"
            style={{
              color: tema.colors.onSurfaceVariant,
              marginHorizontal: 28,
              marginBottom: 8,
            }}
          >
            Categorías
          </Text>
        }
      ></FlatList>
    </View>
  );
}

const styles = StyleSheet.create({});
