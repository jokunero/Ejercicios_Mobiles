import { temaclaro, temaoscuro } from "@/themes/Temas";
import { useColorScheme } from "react-native";
import { MD3Theme } from "react-native-paper";

export function useTema(): MD3Theme {
  const tipotema = useColorScheme();
  return tipotema == "light" ? temaclaro : temaoscuro;
}
