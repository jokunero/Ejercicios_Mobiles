import { useTema } from "@/hooks/useTema"
import { StyleSheet } from "react-native"
import { Avatar, Card } from "react-native-paper"

export default function AnuncioNavidad() {
  const tema = useTema()
  return (
    <Card style={[styles.anuncio, { backgroundColor: tema.colors.tertiary }]}>
      <Card.Title
        title="¡Ofertas de Navidad!"
        titleVariant="titleLarge"
        titleStyle={{ color: tema.colors.onTertiary }}
        subtitle="Estrena PC con los mejores precios"
        subtitleStyle={{ color: tema.colors.onTertiary }}
        left={(props) => (
          <Avatar.Icon
            {...props}
            icon="pine-tree"
            color={tema.colors.tertiary}
            style={{ backgroundColor: tema.colors.onTertiary }}
          />
        )}
      />
    </Card>
  )
}

const styles = StyleSheet.create({
  anuncio: {
    marginHorizontal: 12,
    marginVertical: 8,
  },
})
