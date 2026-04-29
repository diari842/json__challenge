import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Product(props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: props.image }} style={styles.image} />
      <Text style={styles.name}>{props.name}</Text>
      <Text>${props.price}</Text>
      <Text>{props.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 10,
    margin: 10,
    borderRadius: 10
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 10
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold'
  }
});