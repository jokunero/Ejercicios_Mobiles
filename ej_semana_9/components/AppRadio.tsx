import React, { useState, useCallback } from 'react';
import { StyleSheet, View, Alert, FlatList, Modal, ActivityIndicator, ListRenderItemInfo } from 'react-native';
import { Text, Searchbar, MD3Theme } from 'react-native-paper';
import { Emisora } from '../model/Types';
import { consultarEmisoras } from '../repository/RadioRepository';
import EmisoraCard from './EmisoraCard';
import Reproductor from './Reproductor';

type AppRadioProps = {
  tema: MD3Theme;
  setTema: (tema: MD3Theme) => void;
};

const  AppRadio = ({ tema, setTema }: AppRadioProps) => {
  const [emisora, setEmisora] = useState<Emisora | undefined>(undefined);
  const [busqueda, setBusqueda] = useState('');
  const [listaEmisoras, setListaEmisoras] = useState<Emisora[]>([]);
  const [offset, setOffset] = useState(0);
  const [cargando, setCargando] = useState(false);

const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Emisora>) => (
      <EmisoraCard emisora={item} setEmisora={setEmisora} />
    ),
    []
  );

  const accionConsultarEmisoras = async (esNuevaBusqueda = false) => {
    if (cargando) return;

    const offsetActual = esNuevaBusqueda ? 0 : offset;
    setCargando(true);

    try {
      const resultados = await consultarEmisoras(busqueda, offsetActual, 10);
      setListaEmisoras(prev =>
        esNuevaBusqueda ? resultados : [...prev, ...resultados]
      );
      setOffset(offsetActual + 10);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron consultar más emisoras');
    } finally {
      setCargando(false);
    }
  };

  const buscarEmisoras = () => {
    accionConsultarEmisoras(true);
  };

  return (
    <View style={styles.container}>
      <Text variant="titleLarge" style={styles.title}>Radios del Mundo</Text>
      <Searchbar
        placeholder="Buscar emisora..."
        onChangeText={setBusqueda}
        value={busqueda}
        onSubmitEditing={buscarEmisoras}
        onIconPress={buscarEmisoras}
      />
      <FlatList
        data={listaEmisoras}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        onEndReached={accionConsultarEmisoras}
        onEndReachedThreshold={0.5}
        ListFooterComponent={cargando ? <ActivityIndicator /> : undefined}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
      />
      <Modal
        visible={emisora !== undefined}
        transparent={true}
        animationType="slide"
      >
        {emisora && (
          <Reproductor emisora={emisora} setEmisora={setEmisora} />
        )}
      </Modal>
    </View>
  );
};

export default AppRadio

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  title: {
    marginBottom: 16,
    textAlign: 'center',
  },
});
