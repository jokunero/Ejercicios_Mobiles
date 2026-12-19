import { useEffect, useRef } from "react"
import { Animated, FlatList, StyleSheet, View, ViewStyle } from "react-native"
import { Card } from "react-native-paper"

const COLOR_HUESO = "#E4E6F1"

function usePulso(activo: boolean = true) {
  const opacidad = useRef(new Animated.Value(0.4)).current

  useEffect(() => {
    if (!activo) return
    const animacion = Animated.loop(
      Animated.sequence([
        Animated.timing(opacidad, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacidad, {
          toValue: 0.4,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    )
    animacion.start()
    return () => animacion.stop()
  }, [activo, opacidad])

  return opacidad
}

type HuesoProps = {
  style: ViewStyle | ViewStyle[]
  opacidad: Animated.Value
}

function Hueso({ style, opacidad }: HuesoProps) {
  return <Animated.View style={[styles.hueso, style, { opacity: opacidad }]} />
}

type Props = {
  opacidad?: Animated.Value
}

export default function ProductoSkeleton({ opacidad }: Props) {
  const pulsoPropio = usePulso(!opacidad)
  const o = opacidad ?? pulsoPropio

  return (
    <Card style={styles.card} mode="elevated">
      <View style={styles.cover}>
        <Hueso opacidad={o} style={styles.imagen} />
      </View>

      <View style={styles.titulo}>
        <View style={styles.textos}>
          <Hueso opacidad={o} style={styles.nombre} />
          <Hueso opacidad={o} style={styles.marca} />
        </View>
        <Hueso opacidad={o} style={styles.chip} />
      </View>

      <View style={styles.contenido}>
        <Hueso opacidad={o} style={styles.precio} />
      </View>
    </Card>
  )
}

type ListaProps = {
  cantidad?: number
}

export function ListaProductoSkeleton({ cantidad = 3 }: ListaProps) {
  const opacidad = usePulso()
  const datos = Array.from({ length: cantidad }, (_, i) => i)

  return (
    <FlatList
      data={datos}
      keyExtractor={(i) => String(i)}
      renderItem={() => <ProductoSkeleton opacidad={opacidad} />}
      scrollEnabled={false}
      accessible={true}
      accessibilityRole="progressbar"
      accessibilityLabel="Cargando productos"
    />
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
    padding: 12,
  },
  imagen: {
    flex: 1,
    borderRadius: 12,
  },
  titulo: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 72,
    paddingTop: 12,
    paddingLeft: 16,
  },
  textos: {
    flex: 1,
    gap: 10,
  },
  nombre: {
    height: 18,
    width: "75%",
  },
  marca: {
    height: 16,
    width: "40%",
  },
  chip: {
    width: 96,
    height: 32,
    borderRadius: 16,
    marginLeft: 12,
    marginRight: 16,
  },
  contenido: {
    alignItems: "flex-end",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  precio: {
    width: 110,
    height: 30,
    borderRadius: 8,
  },
  hueso: {
    backgroundColor: COLOR_HUESO,
    borderRadius: 6,
  },
})
