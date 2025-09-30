import React from "react";
import { FlatList, StyleSheet, Text, View, StatusBar, TouchableOpacity } from "react-native";
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../utils/searchEngine";

export default function ProductListScreen() {
  const products = getAllProducts();
  
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      {/*  Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Product Catalog</Text>
          <Text style={styles.headerSubtitle}>{products.length} amazing products</Text>
        </View>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{products.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </View>
      </View>
      
      {/* Products List */}
      <FlatList
        data={products}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <ProductCard product={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderText}>All Products</Text>
            <Text style={styles.listHeaderSubtext}>Browse our complete collection</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#f8f9fa" 
  },
  
  //  Header
  header: {
    backgroundColor: "#fff",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20
  },
  
  headerContent: {
    alignItems: "center",
    marginBottom: 16
  },
  
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4
  },
  
  headerSubtitle: {
    fontSize: 16,
    color: "#666",
    fontStyle: "italic"
  },
  
  statsContainer: {
    flexDirection: "row",
    justifyContent: "center"
  },
  
  statItem: {
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e9ecef"
  },
  
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#007bff"
  },
  
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 2
  },
  
  // List
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20
  },
  
  listHeader: {
    alignItems: "center",
    marginBottom: 20,
    paddingVertical: 16
  },
  
  listHeaderText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4
  },
  
  listHeaderSubtext: {
    fontSize: 14,
    color: "#666",
    fontStyle: "italic"
  }
});
