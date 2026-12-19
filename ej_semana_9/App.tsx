import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Alert, FlatList, Modal } from 'react-native';
import { Text, Searchbar, Switch, IconButton, PaperProvider } from 'react-native-paper';
import { MD3Theme } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

import AppRadio from './components/AppRadio';
import { temaOscuro } from './themes/TemaOscuro';
import { temaClaro } from './themes/TemaClaro';

export default function App() {
  const [tema, setTema] = useState<MD3Theme | undefined>(undefined);

  const cargarTemaInicial = async () => {
    try {
      const temaGuardado = await AsyncStorage.getItem('tema');
      if (temaGuardado === 'oscuro') {
        setTema(temaOscuro);
      } else {
        setTema(temaClaro);
      }
    } catch (error) {
      setTema(temaClaro);
    }
  };

  useEffect(() => {
    cargarTemaInicial();
  }, []);

  if (tema === undefined) {
    return <View />;
  }

  return (
    <PaperProvider theme={tema}>
      <AppRadio tema={tema} setTema={setTema} />
    </PaperProvider>
  );
}
