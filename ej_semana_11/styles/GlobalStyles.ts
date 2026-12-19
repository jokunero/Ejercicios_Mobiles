import { StyleSheet } from "react-native";

export const GlobalStyle = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "#F0F2F5",
    padding: 12,
  },
  titulo: {
    marginVertical: 32,
    fontWeight: "bold",
    textAlign: "center",
  },
  imagen: {
    width: "100%",
    aspectRatio: 1,
    alignItems: "center",
    marginBottom: 20,
    borderRadius: 25,
    resizeMode: "cover",
  },
});
