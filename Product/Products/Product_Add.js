import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, ScrollView, StyleSheet } from 'react-native';

export default function Product_Add() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState('');
  const [rating, setRating] = useState('');
  const [stock, setStock] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [images, setImages] = useState('');

  const handleSubmit = () => {
    fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: title,
        description: description,
        price: price,
        discountPercentage: discountPercentage,
        rating: rating,
        stock: stock,
        brand: brand,
        category: category,
        images: images,
      }),
    })
      .then((res) => res.json())
      .then(console.log);
    Alert.alert("Add sucessfull");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Add a Product</Text>
      
      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} placeholder="Enter title" value={title} onChangeText={setTitle} />
      
      <Text style={styles.label}>Description</Text>
      <TextInput style={styles.input} placeholder="Enter description" value={description} onChangeText={setDescription} />
      
      <Text style={styles.label}>Price</Text>
      <TextInput style={styles.input} placeholder="Enter price" value={price} onChangeText={setPrice} />
      
      <Text style={styles.label}>Discount Percentage</Text>
      <TextInput style={styles.input} placeholder="Enter discount percentage" value={discountPercentage} onChangeText={setDiscountPercentage} />
      
      <Text style={styles.label}>Rating</Text>
      <TextInput style={styles.input} placeholder="Enter rating" value={rating} onChangeText={setRating} />
      
      <Text style={styles.label}>Stock</Text>
      <TextInput style={styles.input} placeholder="Enter stock" value={stock} onChangeText={setStock} />
      
      <Text style={styles.label}>Brand</Text>
      <TextInput style={styles.input} placeholder="Enter brand" value={brand} onChangeText={setBrand} />
      
      <Text style={styles.label}>Category</Text>
      <TextInput style={styles.input} placeholder="Enter category" value={category} onChangeText={setCategory} />
      
      <Text style={styles.label}>Images</Text>
      <TextInput style={styles.input} placeholder="Enter images URL(s)" value={images} onChangeText={setImages} />
      
      <View style={styles.buttonContainer}>
        <Button title="SUBMIT" onPress={handleSubmit} color="#2196F3" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#ffffff' },
  header: { fontSize: 20, fontWeight: 'bold', color: '#0000cd', marginBottom: 10 },
  label: { fontSize: 15, fontWeight: 'bold', color: '#555', marginTop: 10 },
  input: { fontSize: 16, color: '#333', paddingVertical: 8 },
  buttonContainer: { marginTop: 20, marginBottom: 40 }
});