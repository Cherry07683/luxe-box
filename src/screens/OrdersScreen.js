import React from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useShop } from '../context/ShopContext';
import { COLORS } from '../theme/colors';

export default function OrdersScreen({ navigation }) {
  const { orders } = useShop();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Orders</Text>
      <Text style={styles.subtitle}>
        Every gift tells a story.
      </Text>

      <FlatList
        data={orders}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="cube-outline"
              size={64}
              color={COLORS.gold}
            />
            <Text style={styles.subtitle}>
              You have no orders yet.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.number}>{item.id}</Text>

            <Text style={styles.subtitle}>
              {new Date(item.date).toLocaleDateString()}
            </Text>

            <Text style={styles.status}>
              {[
                'Order confirmed',
                'Preparing your gift',
                'Out for delivery',
                'Delivered',
              ][Math.min(3, Math.max(0, Math.floor(
                (Date.now() - new Date(item.date).getTime()) / 30000
              ))) ]}
            </Text>

            {item.items.map(product => (
              <Text key={product.id} style={styles.product}>
                {product.symbol} {product.name}
                {' × '}{product.quantity}
              </Text>
            ))}

            <Text style={styles.total}>
              {item.total.toLocaleString()} ₸
            </Text>

            <Pressable
              style={styles.button}
              onPress={() =>
                navigation.navigate('Tracking', {
                  orderId: item.id,
                })
              }
            >
              <Text style={styles.buttonText}>
                Track order
              </Text>
            </Pressable>

            <Pressable
              style={styles.outline}
              onPress={() =>
                navigation.navigate('Receipt', {
                  orderId: item.id,
                })
              }
            >
              <Text style={styles.outlineText}>
                View receipt
              </Text>
            </Pressable>
          </View>
        )}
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
    fontSize: 32,
    color: COLORS.brown,
    fontWeight: '300',
  },
  subtitle: {
    color: COLORS.muted,
    marginVertical: 8,
    fontSize: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginVertical: 10,
  },
  number: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.brown,
  },
  status: {
    color: COLORS.success,
    fontWeight: '600',
    marginVertical: 10,
  },
  product: {
    color: COLORS.text,
    fontSize: 16,
    marginVertical: 5,
  },
  total: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.brown,
    marginVertical: 16,
  },
  button: {
    backgroundColor: COLORS.brown,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  outline: {
    borderWidth: 1,
    borderColor: COLORS.gold,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  outlineText: {
    color: COLORS.brown,
    fontWeight: '600',
  },
  empty: {
    alignItems: 'center',
    marginTop: 80,
  },
});