import React, { useState } from 'react';
import { Animated, StyleSheet, Text, TextInput, TouchableOpacity, Vibration, View } from 'react-native';
import productCatalog from "../../data/productCatalog.json";

export default function SearchBar({ 
  onSearch, 
  placeholder = "What are you looking for today?",
  showSuggestions = true,
  value = "", 
  onChangeText = null 
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(1));

  const handleSearch = () => {
    if (value.trim()) {
      
      Vibration.vibrate(50);
      
      
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        })
      ]).start();
      
      onSearch(value.trim());
      console.log(' Search triggered for:', value);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const suggestSet = new Set();
  try {
    const items = Array.isArray(productCatalog) ? productCatalog : [];
    for (const p of items.slice(0, 200)) {
      if (p?.category) suggestSet.add(String(p.category));
      if (p?.brand) suggestSet.add(String(p.brand));
      if (p?.product_name) suggestSet.add(String(p.product_name));
      if (suggestSet.size >= 2) break;
    }
  } catch (e) { /* ignore suggestion errors */ }
  const quickSuggestions = Array.from(suggestSet).slice(0, 10);

  return (
    <View style={styles.container}>
    
      {/* Main Search */}
      <View style={[styles.searchContainer, isFocused ? styles.searchContainerFocused : null]}>
        <TextInput
          style={styles.searchInput}
          placeholder={placeholder}
          placeholderTextColor="#999"
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={handleSearch}
          onFocus={handleFocus}
          onBlur={handleBlur}
          returnKeyType="search"
        />
        
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <TouchableOpacity 
            style={[styles.searchButton, value.trim() ? styles.searchButtonActive : null]} 
            onPress={handleSearch}
            disabled={!value.trim()}
            activeOpacity={0.8}
          >
            <Text style={styles.searchButtonText}>🔍</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Quick Suggestions */}
      {showSuggestions && (
        <Animated.View style={[styles.suggestionsContainer, { opacity: fadeAnim }]}>
          <Text style={styles.suggestionsTitle}>Quick suggestions:</Text>
          <View style={styles.suggestionsList}>
            {quickSuggestions.map((suggestion, index) => (
              <TouchableOpacity
                key={index}
                style={styles.suggestionChip}
                onPress={() => {
                 
                  Vibration.vibrate(30);
                  
                  if (onChangeText) {
                    onChangeText(suggestion);
                  }
                  onSearch(suggestion);
                }}
                activeOpacity={0.7}
              >
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#e1e5e9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden'
  },
  
  searchContainerFocused: {
    borderColor: '#007bff',
    shadowColor: '#007bff',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8
  },
  
  searchInput: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: '#333',
    backgroundColor: 'transparent'
  },
  
  searchButton: {
    backgroundColor: '#e1e5e9',
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    transform: [{ scale: 1 }]
  },
  
  searchButtonActive: {
    backgroundColor: '#007bff',
    shadowColor: '#007bff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    transform: [{ scale: 1.05 }]
  },
  
  searchButtonText: {
    fontSize: 20,
    color: '#666'
  },
  
  suggestionsContainer: {
    marginTop: 16,
    paddingHorizontal: 4
  },
  
  suggestionsTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    fontStyle: 'italic'
  },
  
  suggestionsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  
  suggestionChip: {
    backgroundColor: '#f0f8ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#cce7ff'
  },
  
  suggestionText: {
    fontSize: 12,
    color: '#007bff',
    fontWeight: '500'
  }
});
