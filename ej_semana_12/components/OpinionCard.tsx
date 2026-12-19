import { useTema } from "@/hooks/useTema"
import { Opinion } from "@/model/Opinion"
import { StyleSheet, View } from "react-native"
import { Card, Text } from "react-native-paper"
import Estrellas from "./Estrellas"

type OpinionCardProps = {
  opinion: Opinion
}

export default function OpinionCard({ opinion }: OpinionCardProps) {
  const tema = useTema()
  const fecha = opinion.fecha.split("-").reverse().join("/")
  return (
    <Card style={[styles.tarjeta, { backgroundColor: tema.colors.surface }]}>
      <Card.Content style={styles.contenido}>
        <View style={styles.fila}>
          <Text variant="titleSmall">{opinion.usuario}</Text>
          <Text
            variant="bodySmall"
            style={{ color: tema.colors.onSurfaceVariant }}
          >
            {fecha}
          </Text>
        </View>
        <Estrellas valoracion={opinion.valoracion} tamaño={16} />
        <Text variant="bodyMedium">{opinion.texto}</Text>
      </Card.Content>
    </Card>
  )
}

const styles = StyleSheet.create({
  tarjeta: {
    marginBottom: 12,
  },
  contenido: {
    gap: 6,
  },
  fila: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
})
