import { useTema } from "@/hooks/useTema";
import { Caracteristicas } from "@/model/Caracteristica";
import { StyleSheet } from "react-native";
import { DataTable, Text } from "react-native-paper";

type TablaCaracteristicasProps = {
  caracteristicas: Caracteristicas;
};

export default function TablaCaracteristicas({
  caracteristicas,
}: TablaCaracteristicasProps) {
  const tema = useTema();
  return (
    <DataTable>
      {caracteristicas.map((c, i) => (
        <DataTable.Row
          key={c.id}
          style={[
            styles.fila,
            { borderBottomColor: tema.colors.outlineVariant },
            i === caracteristicas.length - 1 && styles.sinSeparador,
          ]}
        >
          <DataTable.Cell style={styles.celdaNombre}>
            <Text
              variant="bodyMedium"
              style={{ color: tema.colors.onSurfaceVariant }}
            >
              {c.caracteristica}
            </Text>
          </DataTable.Cell>
          <DataTable.Cell style={styles.celdaValor}>
            <Text variant="bodyMedium" style={styles.valor}>
              {c.valor}
            </Text>
          </DataTable.Cell>
        </DataTable.Row>
      ))}
    </DataTable>
  );
}

const styles = StyleSheet.create({
  fila: {
    minHeight: 44,
    paddingHorizontal: 0,
  },
  sinSeparador: {
    borderBottomWidth: 0,
  },
  celdaNombre: {
    flex: 2,
    paddingVertical: 10,
    paddingRight: 12,
  },
  celdaValor: {
    flex: 3,
    paddingVertical: 10,
    justifyContent: "flex-end",
  },
  valor: {
    fontWeight: "600",
    textAlign: "right",
  },
});
