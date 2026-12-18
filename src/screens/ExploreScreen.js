import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { PRODUCTS } from '../data/products';
import { COLORS } from '../theme/colors';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  'All',
  'Classic',
  'Luxury',
  'Romantic',
  'Business',
];

export default function ExploreScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(query.trim().toLowerCase());

      const matchesCategory =
        category === 'All' ||
        product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [query, category]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Find your perfect gift
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Search gift boxes..."
        placeholderTextColor={COLORS.muted}
        value={query}
        onChangeText={setQuery}
      />

      <View style={{ marginBottom: 20 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {CATEGORIES.map(item => (
            <Pressable
              key={item}
              onPress={() => setCategory(item)}
              style={[
                styles.chip,
                category === item && styles.active,
              ]}
            >
              <Text
                style={{
                  color:
                    category === item
                      ? '#FFFFFF'
                      : COLORS.brown,
                }}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate('Details', {
                product: item,
              })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No gifts found. Try another search.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: 26,
    color: COLORS.brown,
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
    color: COLORS.text,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.border,
    marginRight: 8,
  },
  active: {
    backgroundColor: COLORS.brown,
  },
  empty: {
    textAlign: 'center',
    color: COLORS.muted,
    marginTop: 40,
  },
});