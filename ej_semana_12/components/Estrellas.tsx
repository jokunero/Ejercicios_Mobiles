import { useTema } from "@/hooks/useTema"
import { StyleSheet, View } from "react-native"
import { Icon } from "react-native-paper"

type EstrellasProps = {
  valoracion: number
  tamaño: number
}

export default function Estrellas({ valoracion, tamaño }: EstrellasProps) {
  const tema = useTema()

  function getIcono(posicion: number): string {
    return posicion <= Math.round(valoracion) ? "star" : "star-outline"
  }

  return (
    <View style={styles.fila}>
      {[1, 2, 3, 4, 5].map((posicion) => (
        <Icon
          key={posicion}
          source={getIcono(posicion)}
          size={tamaño}
          color={tema.colors.primary}
        />
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: "row",
    gap: 4,
  },
})
