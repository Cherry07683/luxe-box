import React from 'react';
import {
  FlatList,
  Text,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../theme/colors';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

export default function FavoritesScreen({ navigation }) {
  const { favorites } = useShop();

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={{ padding: 20 }}
      data={favorites}
      keyExtractor={item => item.id}
      ListHeaderComponent={
        <Text style={styles.title}>
          Your wishlist
        </Text>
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
      ListEmptyComponent={
        <Text style={styles.empty}>
          Save your favorite gifts here. ♡
        </Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: 30,
    color: COLORS.brown,
    marginBottom: 20,
  },
  empty: {
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 60,
    fontSize: 16,
  },
});