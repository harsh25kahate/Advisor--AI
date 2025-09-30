import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import { getAllProducts, searchProducts } from '../utils/searchEngine';

export default function HomeScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [lastQuery, setLastQuery] = useState('');

  const handleSearch = async (searchQuery) => {
    const queryToSearch = searchQuery || query;
    if (!queryToSearch.trim()) return;

    setLoading(true);
    setShowAllProducts(false);
    setLastQuery(queryToSearch);

    try {
      const products = await searchProducts(queryToSearch);
      setResults(products || []);
    } catch (error) {
      console.error(' Search error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleShowAllProducts = () => {
    setShowAllProducts(true);
    const allProducts = getAllProducts();
    setResults(allProducts || []);
    setLastQuery('');
  };

  const handleClearSearch = () => {
    setQuery('');
    setResults([]);
    setShowAllProducts(false);
    setLastQuery('');
  };

  const getDisplayTitle = () => {
    if (showAllProducts) return 'All Products';
    if (lastQuery && results.length > 0)
      return `Search Results for "${lastQuery}" (${results.length} found)`;
    if (lastQuery && results.length === 0)
      return `No Results for "${lastQuery}"`;
    return 'Search Products';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />

      {/*  Header and Logo */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.appName}>Advisor_X</Text>
        </View>
        <Text style={styles.tagline}>      Your Intelligent Product Guide</Text>
      </View>

      {/*  Search Bar */}
      <View style={styles.searchSection}>
        <SearchBar
          onSearch={handleSearch}
          placeholder="What are you looking for today?"
          showSuggestions={
            !loading && results.length === 0 && !showAllProducts && !lastQuery
          }
          value={query}
          onChangeText={setQuery}
        />

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.actionButton, styles.clearButton]}
            onPress={handleClearSearch}>
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.showAllButton]}
            onPress={handleShowAllProducts}>
            <Text style={styles.showAllButtonText}>Show All Products</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Results Area */}
      <View style={styles.resultsSection}>
        <Text style={styles.resultsTitle}>{getDisplayTitle()}</Text>

        {loading && (
          <View style={styles.centerContent}>
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Please wait…</Text>
              <Text style={styles.loadingSubtext}>
                Fetching results. It may take a few seconds on the first search.
              </Text>
              <Text style={styles.loadingQuery}>
                Searching for: "{lastQuery}"
              </Text>
            </View>
          </View>
        )}

        {!loading && results.length > 0 && (
          <ScrollView
            style={styles.resultsList}
            showsVerticalScrollIndicator={false}>
            {results.map((product, index) => (
              <ProductCard key={`${product.id || index}`} product={product} />
            ))}
          </ScrollView>
        )}

        {!loading && lastQuery && results.length === 0 && (
          <View style={styles.centerContent}>
            <View style={styles.noResultsContainer}>
              <Text style={styles.noResultsText}>
                No matching products found
              </Text>
              <Text style={styles.suggestionText}>
                Try different keywords or browse all products
              </Text>
              <TouchableOpacity
                style={styles.browseButton}
                onPress={handleShowAllProducts}>
                <Text style={styles.browseButtonText}>Browse All Products</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Examples section  */}
        {!loading && !lastQuery && !showAllProducts && (
          <View style={styles.examplesContainer}>
            <Text style={styles.examplesTitle}>Try searching for:</Text>
            <Text style={styles.exampleLine}>• I need headphones</Text>
            <Text style={styles.exampleLine}>
              • I am getting body pain, suggest some device
            </Text>
            <Text style={styles.exampleLine}>• Healthtech and wellness</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  //  Header
  header: {
    backgroundColor: '#f5f4ff',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  logo: {
    width: 50,
    height: 50,
    marginRight: 12,
  },

  appName: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#333',
    letterSpacing: 0.5,
  },

  tagline: {
    fontSize: 16,
    color: 'purple',
    textAlign: 'center',
    fontStyle: 'italic',
    fontWeight:'500'
  },

  //  Search Section
  searchSection: {
    margin: 20,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },

  buttonContainer: {
    marginTop:"20px",
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },

  actionButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  clearButton: {
    backgroundColor: '#f8f9fa',
    borderWidth: 2,
    borderColor: '#e1e5e9',
  },

  clearButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },

  showAllButton: {
    backgroundColor: '#6C63FF',
  },

  showAllButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  //  Results Section
  resultsSection: {
    flex: 1,
    paddingHorizontal: 20,
  },

  resultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },

  resultsList: {
    flex: 1,
  },

  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },

  // Loading Section
  loadingContainer: {
    alignItems: 'center',
    padding: 30,
  },

  loadingText: {
    fontSize: 20,
    color: '#6C63FF',
    marginBottom: 8,
    fontWeight: '600',
  },

  loadingSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },

  loadingQuery: {
    fontSize: 14,
    color: '#6C63FF',
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },

  // No Results 
  noResultsContainer: {
    alignItems: 'center',
    padding: 30,
  },

  noResultsText: {
    fontSize: 20,
    color: '#dc3545',
    marginBottom: 8,
    textAlign: 'center',
    fontWeight: '600',
  },

  suggestionText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },

  browseButton: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
  },

  browseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Examples section
  examplesContainer: {
    marginTop: 8,
    marginBottom: 20,
    backgroundColor: '#f5f4ff',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  examplesTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4c3e8a',
    marginBottom: 8,
  },
  exampleLine: {
    fontSize: 14,
    color: '#5f5c70',
    marginBottom: 4,
  },
});
