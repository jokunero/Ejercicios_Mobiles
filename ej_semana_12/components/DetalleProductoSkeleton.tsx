import { useEffect, useRef } from "react"
import {
    Animated,
    Easing,
    ScrollView,
    StyleProp,
    StyleSheet,
    View,
    ViewStyle,
} from "react-native"
import { Divider, useTheme } from "react-native-paper"

type BoneProps = {
  width?: ViewStyle["width"]
  height?: number
  radius?: number
  style?: StyleProp<ViewStyle>
  opacity: Animated.Value
}

const Bone = ({
  width = "100%",
  height = 14,
  radius = 6,
  style,
  opacity,
}: BoneProps) => {
  const theme = useTheme()
  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius: radius,
          backgroundColor: theme.colors.surfaceVariant,
          opacity,
        },
        style,
      ]}
    />
  )
}

type DetalleProductoSkeletonProps = {
  filas?: number
}

export default function DetalleProductoSkeleton({
  filas = 4,
}: DetalleProductoSkeletonProps) {
  const theme = useTheme()
  const opacity = useRef(new Animated.Value(0.4)).current

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    )
    loop.start()
    return () => loop.stop()
  }, [opacity])

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        scrollEnabled={false}
        accessibilityLabel="Cargando producto"
        accessibilityState={{ busy: true }}
      >
        <View
          style={[styles.imageWrap, { backgroundColor: theme.colors.surface }]}
        >
          <Bone opacity={opacity} width={130} height={170} radius={8} />
        </View>

        <View style={styles.body}>
          <Bone opacity={opacity} width="65%" height={24} />

          <View style={[styles.row, styles.mt12]}>
            <Bone opacity={opacity} width={40} height={14} />
            <Bone
              opacity={opacity}
              width={120}
              height={32}
              radius={8}
              style={styles.ml12}
            />
          </View>

          <Bone opacity={opacity} width={80} height={18} style={styles.mt16} />

          <View style={[styles.row, styles.mt12]}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Bone
                key={i}
                opacity={opacity}
                width={20}
                height={20}
                radius={10}
                style={i > 0 && styles.ml4}
              />
            ))}
            <Bone opacity={opacity} width={50} height={14} style={styles.ml8} />
          </View>

          <View style={styles.mt16}>
            <Bone opacity={opacity} width="100%" />
            <Bone opacity={opacity} width="95%" style={styles.mt8} />
            <Bone opacity={opacity} width="45%" style={styles.mt8} />
          </View>

          <View
            style={[
              styles.segmented,
              styles.mt16,
              { borderColor: theme.colors.outlineVariant },
            ]}
          >
            <View
              style={[
                styles.segment,
                { backgroundColor: theme.colors.secondaryContainer },
              ]}
            >
              <Bone opacity={opacity} width="60%" height={14} />
            </View>
            <View
              style={[
                styles.segment,
                styles.segmentDivider,
                { borderLeftColor: theme.colors.outlineVariant },
              ]}
            >
              <Bone opacity={opacity} width="55%" height={14} />
            </View>
          </View>

          <View style={styles.mt8}>
            {Array.from({ length: filas }).map((_, i) => (
              <View key={i}>
                <View style={styles.specRow}>
                  <Bone opacity={opacity} width="35%" height={14} />
                  <Bone
                    opacity={opacity}
                    width={i === 0 ? "45%" : "35%"}
                    height={14}
                  />
                </View>
                {i < filas - 1 && <Divider />}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Bone opacity={opacity} width="100%" height={44} radius={22} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingBottom: 80 },
  imageWrap: {
    height: 200,
    alignItems: "center",
    justifyContent: "center",
  },
  body: { padding: 16 },
  row: { flexDirection: "row", alignItems: "center" },
  segmented: {
    flexDirection: "row",
    height: 40,
    borderWidth: 1,
    borderRadius: 20,
    overflow: "hidden",
  },
  segment: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  segmentDivider: { borderLeftWidth: 1 },
  specRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
  },
  footer: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 12,
  },
  mt8: { marginTop: 8 },
  mt12: { marginTop: 12 },
  mt16: { marginTop: 16 },
  ml4: { marginLeft: 4 },
  ml8: { marginLeft: 8 },
  ml12: { marginLeft: 12 },
})
