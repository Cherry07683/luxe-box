import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';

import { COLORS } from '../theme/colors';
import ProductCard from '../components/ProductCard';
import useProducts from '../hooks/useProducts';

export default function HomeScreen({ navigation }) {
  const { products, rate, loading, error, reload } =
    useProducts();

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={{ padding: 20 }}
      data={products}
      keyExtractor={item => item.id}
      ListHeaderComponent={
        <View>
          <Text style={styles.brand}>LuxÉ Box</Text>
          <Text style={styles.subtitle}>
            THE ART OF GIFTING
          </Text>

          <View style={styles.banner}>
            <Text style={styles.label}>
              THE EXCLUSIVE COLLECTION
            </Text>
            <Text style={styles.heading}>
              Gifts worth remembering.
            </Text>
            <Text style={styles.description}>
              Thoughtfully curated. Beautifully presented.
            </Text>
          </View>

          {loading ? (
            <ActivityIndicator color={COLORS.gold} />
          ) : error ? (
            <Pressable onPress={reload}>
              <Text style={styles.rate}>
                {error} Tap to retry.
              </Text>
            </Pressable>
          ) : (
            <Text style={styles.rate}>
              Signature Box ≈ ${(24000 * rate).toFixed(2)} USD
            </Text>
          )}

          <Text style={styles.section}>
            Discover our collection
          </Text>
        </View>
      }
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
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  brand: {
    fontSize: 38,
    fontWeight: '300',
    color: COLORS.brown,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 11,
    letterSpacing: 4,
    color: COLORS.gold,
    textAlign: 'center',
    marginBottom: 24,
  },
  banner: {
    backgroundColor: COLORS.brown,
    padding: 26,
    borderRadius: 22,
    marginBottom: 16,
  },
  label: {
    color: COLORS.gold,
    fontSize: 10,
    letterSpacing: 2,
  },
  heading: {
    fontSize: 32,
    color: COLORS.surface,
    marginVertical: 16,
    fontWeight: '300',
  },
  description: {
    color: COLORS.border,
    lineHeight: 22,
  },
  section: {
    fontSize: 23,
    color: COLORS.brown,
    marginVertical: 20,
  },
  rate: {
    fontSize: 12,
    color: COLORS.muted,
    textAlign: 'center',
  },
});