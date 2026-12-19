import ProductosService from "@/service/ProductosService"
import { StyleSheet, View } from "react-native"
import { Card, Chip, Text } from "react-native-paper"
import { Producto } from "../model/Producto"
import Estrellas from "./Estrellas"

type Props = {
  producto: Producto
  onPress?: (p: Producto) => void
}

export default function ProductoCard({ producto, onPress = () => {} }: Props) {
  const textoOpiniones =
    producto.totalOpiniones === 1
      ? "1 opinión"
      : `${producto.totalOpiniones} opiniones`

  return (
    <Card style={styles.card} mode="elevated" onPress={() => onPress(producto)}>
      <Card.Cover
        source={{ uri: producto.foto }}
        style={styles.cover}
        resizeMode="contain"
      />

      <Card.Content style={styles.contenido}>
        <View style={styles.filaCabecera}>
          <Text variant="titleMedium" style={styles.nombre} numberOfLines={2}>
            {producto.nombre}
          </Text>
          <Chip
            compact
            icon={ProductosService.getIconoCategoria(producto.categoria)}
            style={styles.chip}
            textStyle={styles.chipTexto}
          >
            {producto.categoria}
          </Chip>
        </View>

        <Text variant="bodyLarge" style={styles.marca}>
          {producto.marca}
        </Text>

        <View style={styles.filaInferior}>
          <View style={styles.valoracion}>
            <Estrellas valoracion={producto.mediaValoraciones} tamaño={18} />
            <Text style={styles.opiniones}>({textoOpiniones})</Text>
          </View>
          <Text style={styles.precio}>{producto.precio.toFixed(2)} €</Text>
        </View>
      </Card.Content>
    </Card>
  )
}

const styles = StyleSheet.create({
  card: {
    margin: 16,
    borderRadius: 20,
    backgroundColor: "#F7F8FD",
    overflow: "hidden",
  },
  cover: {
    height: 150,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  contenido: {
    paddingTop: 16,
    paddingBottom: 16,
    gap: 4,
  },
  filaCabecera: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  nombre: {
    flex: 1,
    fontWeight: "700",
    color: "#1C1B1F",
  },
  marca: {
    color: "#6B6B6B",
  },
  chip: {
    backgroundColor: "#E3E4FA",
    borderRadius: 16,
  },
  chipTexto: {
    color: "#3F51B5",
    fontSize: 13,
  },
  filaInferior: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  valoracion: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flexShrink: 1,
  },
  opiniones: {
    color: "#6B6B6B",
    fontSize: 13,
  },
  precio: {
    fontSize: 28,
    fontWeight: "800",
    color: "#D32F2F",
  },
})
