import { useTema } from "@/hooks/useTema"
import { Producto } from "@/model/Producto"
import { Image, StyleSheet, View } from "react-native"
import { Button, Card, Text } from "react-native-paper"

type ProductoItemProps = {
  producto: Producto
  botonDetallePulsado?: (p: Producto) => void
  botonQuitarPulsado?: (p: Producto) => void
}

export default function ProductoItem({
  producto,
  botonDetallePulsado = () => {},
  botonQuitarPulsado = () => {},
}: ProductoItemProps) {
  const tema = useTema()
  return (
    <Card
      style={[styles.tarjeta, { backgroundColor: tema.colors.surface }]}
      onPress={() => botonDetallePulsado(producto)}
    >
      <Card.Content style={styles.fila}>
        <Image
          source={{ uri: producto.foto }}
          style={[styles.foto, { backgroundColor: tema.colors.surfaceVariant }]}
          resizeMode="contain"
          accessibilityLabel={producto.nombre}
        />
        <View style={styles.columna}>
          <Text variant="titleMedium" style={{ color: tema.colors.onSurface }}>
            {producto.nombre}
          </Text>
          <Text variant="titleMedium">{producto.precio.toFixed(2)} €</Text>
        </View>
      </Card.Content>
      <Card.Actions>
        <Button
          mode="outlined"
          icon="eye"
          textColor={tema.colors.primary}
          onPress={() => botonDetallePulsado(producto)}
        >
          Detalle
        </Button>
        <Button
          mode="contained"
          icon="delete"
          textColor={tema.colors.tertiary}
          buttonColor={tema.colors.tertiaryContainer}
          onPress={() => botonQuitarPulsado(producto)}
        >
          Quitar
        </Button>
      </Card.Actions>
    </Card>
  )
}

const styles = StyleSheet.create({
  tarjeta: {
    marginHorizontal: 12,
    marginVertical: 6,
  },
  fila: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  columna: {
    flex: 1,
    gap: 4,
  },
  foto: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 12,
  },
})
