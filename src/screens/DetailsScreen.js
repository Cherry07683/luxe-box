import { PRODUCT_IMAGES } from '../data/productImages';
import React, { useEffect, useRef } from 'react';
import {
  Text,
  View,
  ScrollView,
  StyleSheet,
  Image,
  Animated,
  Alert,
} from 'react-native';

import * as Haptics from 'expo-haptics';
import { COLORS } from '../theme/colors';
import { useShop } from '../context/ShopContext';
import PrimaryButton from '../components/PrimaryButton';

export default function DetailsScreen({ route }) {
  const { product } = route.params;
  const { dispatch, favorites } = useShop();
  const opacity = useRef(new Animated.Value(0)).current;

  const isFavorite = favorites.some(
    item => item.id === product.id
  );

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 450,
      useNativeDriver: true,
    }).start();
  }, [opacity]);

  function addToCart() {
    dispatch({
      type: 'ADD_TO_CART',
      payload: product,
    });

    Haptics.notificationAsync(
      Haptics.NotificationFeedbackType.Success
    ).catch(() => {});

    Alert.alert(
      'Added to bag',
      `${product.name} is now in your bag.`
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 20 }}
    >
      <Animated.View
        style={[styles.image, { opacity }]}
      >
        <Image
          source={PRODUCT_IMAGES[product.id]}
          style={{ width: '100%', height: '100%', borderRadius: 24 }}
          resizeMode="cover"
          accessibilityLabel={product.name}
        />
      </Animated.View>

      <Text style={styles.category}>
        {product.category.toUpperCase()}
      </Text>

      <Text style={styles.title}>{product.name}</Text>

      <Text style={styles.price}>
        {product.price.toLocaleString()} ₸
      </Text>

      <Text style={styles.description}>
        {product.description}
      </Text>

      <Text style={styles.heading}>
        Inside your box
      </Text>

      {product.contents.map(item => (
        <View key={item} style={styles.item}>
          <Text style={styles.description}>
            ✦  {item}
          </Text>
        </View>
      ))}

      <PrimaryButton
        title="Add to bag"
        onPress={addToCart}
      />

      <PrimaryButton
        title={
          isFavorite
            ? 'Remove from favorites'
            : 'Save to favorites'
        }
        onPress={() =>
          dispatch({
            type: 'TOGGLE_FAVORITE',
            payload: product,
          })
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  image: {
    height: 250,
    backgroundColor: COLORS.border,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  category: {
    color: COLORS.gold,
    letterSpacing: 3,
    marginTop: 20,
  },
  title: {
    fontSize: 32,
    color: COLORS.brown,
    marginVertical: 10,
  },
  price: {
    fontSize: 24,
    color: COLORS.brown,
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: COLORS.muted,
    lineHeight: 24,
  },
  heading: {
    fontSize: 22,
    color: COLORS.brown,
    marginTop: 24,
    marginBottom: 12,
  },
  item: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: 6,
  },
});