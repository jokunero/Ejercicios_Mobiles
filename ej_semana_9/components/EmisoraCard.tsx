import React from 'react';
import { StyleSheet, FlatList } from 'react-native';
import { Card, Chip, Avatar } from 'react-native-paper';
import { Emisora } from '../model/Types';

type EmisoraCardProps = {
  emisora: Emisora;
  setEmisora: (emisora: Emisora) => void;
};

const EmisoraCardLambda = ({ emisora, setEmisora }: EmisoraCardProps) => {
  return (
    <Card style={styles.card} onPress={() => setEmisora(emisora)}>
      <Card.Title
        title={emisora.nombre}
        subtitle={`${emisora.pais} - ${emisora.idioma}`}
        left={(props) => <Avatar.Image {...props} source={{ uri: emisora.icono }} />}
      />
      <Card.Content>
        <FlatList
          data={emisora.tags}
          keyExtractor={(item, index) => index.toString()}
          numColumns={4}
          scrollEnabled={false}
          renderItem={({ item }) => <Chip style={styles.chip}>{item}</Chip>}
        />
      </Card.Content>
    </Card>
  );
};

const EmisoraCard = React.memo(
  EmisoraCardLambda,
  (prevProps, nextProps) => prevProps.emisora.id === nextProps.emisora.id
);

export default EmisoraCard;

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
  },
  chip: {
    margin: 2,
  },
});
