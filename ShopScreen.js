import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppContext } from './AppContext';

// Sample product data
const PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', price: 89.99 },
  { id: 2, name: 'Smart Phone Case', price: 24.99 },
  { id: 3, name: 'Portable Charger', price: 45.99 },
  { id: 4, name: 'Bluetooth Speaker', price: 59.99 },
];

export default function ShopScreen() {
  const { addToCart, isSaving } = useAppContext();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Shop</Text>
      
      {isSaving && (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="small" color="#2196F3" />
          <Text style={styles.loadingText}>Adding to cart...</Text>
        </View>
      )}

      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <View>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
            </View>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => addToCart(item)}
              disabled={isSaving}
            >
              <Text style={styles.addButtonText}>+ Add</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  loadingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E3F2FD',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    gap: 8,
  },
  loadingText: {
    color: '#1976D2',
    fontWeight: '500',
  },
  productCard: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 10,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
  },
  productPrice: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  addButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
