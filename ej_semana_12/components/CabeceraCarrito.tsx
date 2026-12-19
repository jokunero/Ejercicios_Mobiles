import { useTema } from "@/hooks/useTema"
import { StyleSheet, View } from "react-native"
import { Button, Card, Text } from "react-native-paper"

type CabeceraCarritoProps = {
  total: number
  accionComprar?: () => void
}

export default function CabeceraCarrito({
  total,
  accionComprar = () => {},
}: CabeceraCarritoProps) {
  const tema = useTema()
  return (
    <Card
      style={[
        styles.tarjeta,
        { backgroundColor: tema.colors.primaryContainer },
      ]}
    >
      <Card.Content style={styles.fila}>
        <View>
          <Text
            variant="labelMedium"
            style={{ color: tema.colors.onPrimaryContainer }}
          >
            Total
          </Text>
          <Text
            variant="headlineSmall"
            style={[styles.total, { color: tema.colors.onPrimaryContainer }]}
          >
            {total.toFixed(2)} €
          </Text>
        </View>
        <Button
          mode="contained"
          icon="credit-card"
          buttonColor={tema.colors.primary}
          textColor={tema.colors.onPrimary}
          onPress={accionComprar}
        >
          Comprar
        </Button>
      </Card.Content>
    </Card>
  )
}

const styles = StyleSheet.create({
  tarjeta: {
    margin: 12,
  },
  fila: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  total: {
    fontWeight: "bold",
  },
})
