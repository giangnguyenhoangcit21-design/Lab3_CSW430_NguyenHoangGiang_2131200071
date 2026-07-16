import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, StyleSheet, Button } from 'react-native';

export default function ProductList() {
  const [data, setData] = useState([]);
  const filePath = 'https://dummyjson.com/products/';

  useEffect(() => {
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
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Product list</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title}>Title: {item.title}</Text>
              <Text style={styles.text}>Description:{item.description}</Text>
              <Text style={styles.text}>Price:{item.price}</Text>
              <Text style={styles.discount}>Discount:{item.discountPercentage} off</Text>
              <Text style={styles.text}>Rating: {item.rating}</Text>
              <Text style={styles.text}>Stock: {item.stock}</Text>
              <Text style={styles.text}>Brand: {item.brand}</Text>
              <Text style={styles.text}>Category: {item.category}</Text>
              <View style={styles.buttonRow}>
                <View style={styles.btnSpacing}><Button title="DETAIL" onPress={() => {}} color="#2196F3" /></View>
                <View style={styles.btnSpacing}><Button title="ADD" onPress={() => {}} color="#2196F3" /></View>
                <View style={styles.btnSpacing}><Button title="DELETE" onPress={() => {}} color="#2196F3" /></View>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fcfcfc' },
  header: { fontSize: 28, fontWeight: 'bold', color: '#7a7a7a', marginBottom: 20 },
  itemContainer: { flexDirection: 'row', backgroundColor: '#ffffff', marginBottom: 20, padding: 15 },
  image: { width: 100, height: 100, marginRight: 15 },
  info: { flex: 1 },
  title: { fontSize: 16, fontWeight: 'bold', color: '#555', marginBottom: 5 },
  text: { fontSize: 14, color: '#777', marginBottom: 2 },
  discount: { fontSize: 14, color: '#2e8b57', marginBottom: 2 },
  buttonRow: { flexDirection: 'row', marginTop: 10 },
  btnSpacing: { marginRight: 10 }
});