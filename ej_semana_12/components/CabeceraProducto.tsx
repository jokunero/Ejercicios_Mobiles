import { calcularMedia } from "@/helpers/FuncionesAuxiliares"
import { useTema } from "@/hooks/useTema"
import { ProductoCompleto } from "@/model/Producto"
import ProductosService from "@/service/ProductosService"
import { StyleSheet, View } from "react-native"
import { Chip, Text } from "react-native-paper"
import Estrellas from "./Estrellas"

type CabeceraProductoProps = {
  producto: ProductoCompleto
}

export default function CabeceraProducto({ producto }: CabeceraProductoProps) {
  const tema = useTema()
  const media = calcularMedia(producto.opiniones.map((o) => o.valoracion))
  return (
    <View style={{ backgroundColor: tema.colors.background }}>
      <View style={styles.contenido}>
        <Text variant="titleLarge">{producto.nombre}</Text>
        <View style={styles.fila}>
          <Text
            variant="bodyMedium"
            style={{ color: tema.colors.onSurfaceVariant }}
          >
            {producto.marca}
          </Text>
          <Chip
            compact={true}
            icon={ProductosService.getIconoCategoria(producto.categoria)}
            textStyle={{ color: tema.colors.primary, fontWeight: "bold" }}
          >
            {producto.categoria}
          </Chip>
        </View>

        <Text variant="titleMedium" style={{ color: tema.colors.primary }}>
          {producto.precio.toFixed(2)} €
        </Text>

        <View style={styles.fila}>
          <Estrellas tamaño={20} valoracion={media} />
          <Text
            variant="bodyMedium"
            style={{ color: tema.colors.onSurfaceVariant }}
          >
            {media.toFixed(1)} ({producto.opiniones.length})
          </Text>
        </View>
        <Text variant="bodyMedium">{producto.descripcion}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  contenido: {
    gap: 12,
  },
  fila: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
})
