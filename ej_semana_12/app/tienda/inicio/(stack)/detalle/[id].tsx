import CargadorDetalleProducto from "@/components/CargadorDetalleProducto";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet } from "react-native";

type detalleparams = {
  id: string;
};

export default function detalle() {
  const { id } = useLocalSearchParams<detalleparams>();

  return <CargadorDetalleProducto id={id}></CargadorDetalleProducto>;
}

const styles = StyleSheet.create({});
