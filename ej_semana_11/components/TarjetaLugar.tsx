import { Lugar } from "@/model/Lugar";
import { ImageBackground } from "expo-image";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

type TarjetaLugarProps = {
  lugar: Lugar;
};

export default function TarjetaLugar({ lugar }: TarjetaLugarProps) {
  return (
    <View style={styles.contenedor}>
      <ImageBackground
        style={{ flex: 1, justifyContent: "flex-end" }}
        source={{ uri: lugar.foto }}
        contentFit="cover"
      >
        <View style={{ backgroundColor: "rgba(0,0,0,0.6)", padding: 10 }}>
          <Text
            style={{
              color: "white",
              fontSize: 20,
              fontWeight: "bold",
              marginBottom: 4,
              textTransform: "capitalize",
            }}
          >
            {lugar.nombre}
          </Text>
          <Text style={{ color: "#d1d5db", fontSize: 14 }}>
            {lugar.ciudad},{lugar.pais}
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    width: "100%",
    height: 150,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#e8ebf0",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    marginBottom: 12,
  },
});
