import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, View } from "react-native";

export default function index() {
  const router = useRouter();

  function retrasarInicio() {
    console.log("Retraso");
    setTimeout(() => {
      router.replace("/tienda/inicio");
    }, 700);
  }

  useEffect(() => retrasarInicio, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image
        source={require("../assets/images/icon.png")}
        style={{ width: 300, height: 500 }}
      ></Image>
    </View>
  );
}

const styles = StyleSheet.create({});
