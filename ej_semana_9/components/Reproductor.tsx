import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, Pressable, Image, Alert } from 'react-native';
import { IconButton, useTheme } from 'react-native-paper';
import Slider from '@react-native-community/slider';
import { Audio } from 'expo-av';
import { Emisora } from '../model/Types';

type ReproductorProps = {
  emisora: Emisora;
  setEmisora: (emisora: Emisora | undefined) => void;
};

const Reproductor = ({ emisora, setEmisora }: ReproductorProps) => {
  const theme = useTheme();
  const [reproduciendo, setReproduciendo] = useState<boolean | undefined>(false);
  const [volumen, setVolumen] = useState(1);
  const radio = useRef(new Audio.Sound());

  const reproducir = async () => {
    try {
      await radio.current.loadAsync(
        { uri: emisora.url },
        { shouldPlay: true }
      );
      setReproduciendo(true);
    } catch (error) {
      Alert.alert('Error', 'No se pudo reproducir la emisora');
    }
  };

  const detenerReproduccion = async () => {
    try {
      await radio.current.unloadAsync();
      setReproduciendo(false);
    } catch (error) {
      console.error(error);
    }
  };

  const playPulsado = () => {
    if (reproduciendo === false) {
      reproducir();
    } else if (reproduciendo === true) {
      detenerReproduccion();
    }
  };

  useEffect(() => {
    const ajustarVolumen = async () => {
      await radio.current.setVolumeAsync(volumen);
    };
    ajustarVolumen();
  }, [volumen]);

  return (
    <View style={styles.outerContainer}>
      <Pressable
        style={styles.overlay}
        onPress={() => {
          detenerReproduccion();
          setEmisora(undefined);
        }}
      />
      <View style={[styles.player, { backgroundColor: (theme.colors as any).elevation.level3 }]}>
        <Image
          source={{ uri: emisora.icono }}
          style={styles.image}
          resizeMode="contain"
        />
        <IconButton
          icon={reproduciendo ? 'pause-circle' : 'play-circle'}
          size={48}
          iconColor={theme.colors.primary}
          loading={reproduciendo === undefined}
          onPress={playPulsado}
        />
        <View style={styles.volumeContainer}>
          <IconButton icon="volume-low" size={22} iconColor={(theme.colors as any).onSurfaceVariant} />
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={1}
            step={0.01}
            value={volumen}
            onValueChange={setVolumen}
          />
          <IconButton icon="volume-high" size={22} iconColor={(theme.colors as any).onSurfaceVariant} />
        </View>
      </View>
    </View>
  );
};

export default Reproductor;

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  player: {
    width: '100%',
    padding: 16,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  image: {
    width: '100%',
    height: 200,
  },
  volumeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  slider: {
    flex: 1,
    height: 40,
  },
});
