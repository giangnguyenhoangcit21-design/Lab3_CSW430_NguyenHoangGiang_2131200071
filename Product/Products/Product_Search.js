import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';

export default function ProductSearch() {
  const [data, setData] = useState([]);
  const [value, setValue] = useState('');
  let filePath = 'https://dummyjson.com/products';

  const searchProduct = () => {
    if (value != '') {
      filePath = 'https://dummyjson.com/products/search?q=' + value;
    }
    fetch(filePath)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((d) => {
        setData(d.products);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Search Products</Text>
      <TextInput style={styles.input} value={value} onChangeText={setValue} />
      <Button title="SEARCH" onPress={searchProduct} color="#2196F3" />
      
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemWrapper}>
            <Text style={styles.productDetailText}>Product Detail</Text>
            <Card style={styles.card}>
              <Card.Cover source={{ uri: item.thumbnail }} style={styles.cover} />
              <Card.Content>
                <Text style={styles.cardTitle}>Title: {item.title}</Text>
                <Text style={styles.text}>Description: {item.description}</Text>
                <Text style={styles.text}>Price: ${item.price}</Text>
                <Text style={styles.text}>Discount: {item.discountPercentage}%</Text>
                <Text style={styles.text}>Rating: {item.rating} stars</Text>
                <Text style={styles.text}>Stock: {item.stock} units</Text>
                <Text style={styles.text}>Brand: {item.brand}</Text>
                <Text style={styles.text}>Category: {item.category}</Text>
              </Card.Content>
            </Card>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fcfcfc' },
  header: { fontSize: 18, fontWeight: 'bold', color: '#444', marginBottom: 10 },
  input: { backgroundColor: '#fff', fontSize: 16, padding: 10, marginBottom: 10 },
  itemWrapper: { marginTop: 20 },
  productDetailText: { fontSize: 16, color: '#333', marginBottom: 10 },
  card: { backgroundColor: '#fff', borderRadius: 8, elevation: 1 },
  cover: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
  cardTitle: { fontSize: 26, color: '#777', marginTop: 15, marginBottom: 5 },
  text: { fontSize: 14, color: '#666', marginBottom: 2 }
});