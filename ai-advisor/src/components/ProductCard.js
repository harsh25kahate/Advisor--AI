import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

export default function ProductCard({ product }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.9}>
      <View style={styles.cardHeader}>
        <View style={styles.titleSection}>
          <Text style={styles.title} numberOfLines={2}>{product.product_name}</Text>
          <Text style={styles.brand}>{product.brand}</Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹{Number(product.price).toLocaleString('en-IN')}</Text>
        </View>
      </View>
      
      <View style={styles.categoryContainer}>
        <Text style={styles.category}>{product.category}</Text>
      </View>
      
      <Text style={styles.description} numberOfLines={3}>{product.description}</Text>
      
      <View style={styles.cardFooter}>
        <View style={styles.featureTag}>
          <Text style={styles.featureText}>AI Recommended</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: "#f0f0f0"
  },
  
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12
  },
  
  titleSection: {
    flex: 1,
    marginRight: 12
  },
  
  title: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#1a1a1a",
    lineHeight: 24,
    marginBottom: 4
  },
  
  brand: {
    color: "#666",
    fontSize: 14,
    fontWeight: "500"
  },
  
  priceContainer: {
    backgroundColor: "#f8f9fa",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e9ecef"
  },
  
  price: {
    color: "#28a745",
    fontSize: 16,
    fontWeight: "bold"
  },
  
  categoryContainer: {
    marginBottom: 12
  },
  
  category: {
    fontStyle: "italic",
    color: "#007bff",
    fontSize: 13,
    fontWeight: "500",
    backgroundColor: "#f0f8ff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start"
  },
  
  description: {
    color: "#555",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16
  },
  
  cardFooter: {
    flexDirection: "row",
    justifyContent: "flex-end"
  },
  
  featureTag: {
    backgroundColor: "#fff3cd",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ffeaa7"
  },
  
  featureText: {
    color: "#856404",
    fontSize: 12,
    fontWeight: "600"
  }
});
