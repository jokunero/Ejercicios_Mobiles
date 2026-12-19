import { useTema } from "@/hooks/useTema"
import { Mensaje } from "@/model/Mensaje"
import { StyleSheet } from "react-native"
import { Surface, Text } from "react-native-paper"

type MensajeChatProps = {
  mensaje: Mensaje
}

export default function MensajeChat({ mensaje }: MensajeChatProps) {
  const tema = useTema()
  const esUsuario = mensaje.role === "user"
  return (
    <Surface
      elevation={1}
      style={[
        styles.burbuja,
        {
          alignSelf: esUsuario ? "flex-end" : "flex-start",
          backgroundColor: esUsuario
            ? tema.colors.primary
            : tema.colors.surface,
        },
      ]}
    >
      <Text
        variant="bodyMedium"
        style={{
          color: esUsuario ? tema.colors.onPrimary : tema.colors.onSurface,
        }}
      >
        {mensaje.content}
      </Text>
    </Surface>
  )
}

const styles = StyleSheet.create({
  burbuja: {
    maxWidth: "80%",
    padding: 12,
    marginVertical: 6,
    borderRadius: 12,
  },
})
