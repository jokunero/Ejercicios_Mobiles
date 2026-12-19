import { temaClaro } from "@/themes/TemaClaro";
import { temaOscuro } from "@/themes/TemaOscuro";
import { useColorScheme } from "react-native";
import { MD3Theme } from "react-native-paper";

export function useTema(): MD3Theme {
  const nombretema = useColorScheme();
  return nombretema == "light" ? temaClaro : temaOscuro;
}
