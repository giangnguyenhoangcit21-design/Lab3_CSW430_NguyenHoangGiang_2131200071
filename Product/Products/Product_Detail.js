import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card, Button as PaperButton } from 'react-native-paper';

export default function ProductDetail() {
  const [data, setData] = useState(null);
  const filePath = 'https://dummyjson.com/products/2';

  useEffect(() => {
    fetch(filePath)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((d) => {
        setData(d);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Product Detail</Text>
      {data && (
        <Card style={styles.card}>
          <Card.Cover source={{ uri: data.thumbnail }} style={styles.cover} />
          <Card.Content>
            <Text style={styles.cardTitle}>Title: {data.title}</Text>
            <Text style={styles.text}>Description: {data.description}</Text>
            <Text style={styles.text}>Price: ${data.price}</Text>
            <Text style={styles.text}>Discount: {data.discountPercentage}%</Text>
            <Text style={styles.text}>Rating: {data.rating} stars</Text>
            <Text style={styles.text}>Stock: {data.stock} units</Text>
            <Text style={styles.text}>Brand: {data.brand}</Text>
            <Text style={styles.text}>Category: {data.category}</Text>
          </Card.Content>
          <Card.Actions style={styles.actions}>
            <PaperButton mode="contained" onPress={() => {}} style={styles.button}>Delete</PaperButton>
            <PaperButton mode="contained" onPress={() => {}} style={styles.button}>Cancel</PaperButton>
          </Card.Actions>
        </Card>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fcfcfc' },
  header: { fontSize: 16, color: '#333', marginBottom: 15 },
  card: { backgroundColor: '#fff', borderRadius: 8, elevation: 1 },
  cover: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
  cardTitle: { fontSize: 28, color: '#333', marginTop: 15, marginBottom: 8 },
  text: { fontSize: 14, color: '#333', marginBottom: 3 },
  actions: { justifyContent: 'flex-end', padding: 10 },
  button: { marginLeft: 10, backgroundColor: '#6a5acd', borderRadius: 20 }
});