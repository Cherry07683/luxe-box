import { PRODUCT_IMAGES } from '../data/productImages';
import React, { memo } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Image,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { useShop } from '../context/ShopContext';

function ProductCard({ product, onPress }) {
  const { favorites, dispatch } = useShop();

  const isFavorite = favorites.some(
    item => item.id === product.id
  );

  return (
    <View style={styles.card}>
      <Pressable onPress={onPress}>
        <View style={styles.image}>
          <Image
            source={PRODUCT_IMAGES[product.id]}
            style={{ width: '100%', height: '100%', borderRadius: 14 }}
            resizeMode="cover"
            accessibilityLabel={product.name}
          />
        </View>

        <Text style={styles.category}>
          {product.category.toUpperCase()}
        </Text>

        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          {product.price.toLocaleString()} ₸
        </Text>
      </Pressable>

      <Pressable
        accessibilityLabel="Toggle favorite"
        style={styles.heart}
        onPress={() =>
          dispatch({
            type: 'TOGGLE_FAVORITE',
            payload: product,
          })
        }
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={24}
          color={isFavorite ? COLORS.error : COLORS.brown}
        />
      </Pressable>
    </View>
  );
}

export default memo(ProductCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  image: {
    height: 150,
    backgroundColor: COLORS.background,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  symbol: {
    fontSize: 64,
  },
  category: {
    color: COLORS.gold,
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 12,
  },
  name: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '600',
    marginVertical: 6,
  },
  price: {
    color: COLORS.brown,
    fontSize: 17,
    fontWeight: '500',
  },
  heart: {
    position: 'absolute',
    right: 20,
    top: 20,
    padding: 8,
    backgroundColor: COLORS.surface,
    borderRadius: 30,
  },
});