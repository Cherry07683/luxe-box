import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { useShop } from '../context/ShopContext';
import PrimaryButton from '../components/PrimaryButton';

export default function ReceiptScreen({
  route,
  navigation,
}) {
  const { orders } = useShop();

  const order = orders.find(
    item => item.id === route.params?.orderId
  );

  if (!order) {
    return (
      <View style={styles.empty}>
        <Text style={styles.title}>
          Receipt not found
        </Text>

        <PrimaryButton
          title="Go back"
          onPress={() => navigation.goBack()}
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Ionicons
          name="checkmark-circle"
          size={72}
          color={COLORS.success}
        />

        <Text style={styles.brand}>LuxÉ Box</Text>

        <Text style={styles.title}>
          Order receipt
        </Text>

        <Text style={styles.subtitle}>
          Thank you for choosing LuxÉ Box.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Order information
        </Text>

        <Text style={styles.label}>ORDER NUMBER</Text>
        <Text style={styles.value}>{order.id}</Text>

        <Text style={styles.label}>DATE</Text>
        <Text style={styles.value}>
          {new Date(order.date).toLocaleString()}
        </Text>

        <Text style={styles.label}>CUSTOMER</Text>
        <Text style={styles.value}>
          {order.customer}
        </Text>

        <Text style={styles.label}>PHONE</Text>
        <Text style={styles.value}>{order.phone}</Text>

        <Text style={styles.label}>ADDRESS</Text>
        <Text style={styles.value}>
          {order.address}
        </Text>

        <View style={styles.separator} />

        <Text style={styles.heading}>
          Purchased items
        </Text>

        {order.items.map(item => (
          <View key={item.id} style={styles.product}>
            <Text style={styles.symbol}>
              {item.symbol}
            </Text>

            <View style={{ flex: 1 }}>
              <Text style={styles.value}>
                {item.name}
              </Text>

              <Text style={styles.subtitle}>
                Quantity: {item.quantity}
              </Text>
            </View>

            <Text style={styles.price}>
              {(item.price * item.quantity)
                .toLocaleString()} ₸
            </Text>
          </View>
        ))}

        <View style={styles.separator} />

        <View style={styles.row}>
          <Text style={styles.value}>Subtotal</Text>

          <Text style={styles.value}>
            {order.total.toLocaleString()} ₸
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.value}>Delivery</Text>
          <Text style={styles.value}>Free</Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.row}>
          <Text style={styles.total}>Total</Text>

          <Text style={styles.total}>
            {order.total.toLocaleString()} ₸
          </Text>
        </View>

        <Text style={styles.label}>
          PAYMENT METHOD
        </Text>

        <Text style={styles.value}>
          {order.paymentMethod || 'Demo'}
        </Text>

        <Text style={styles.label}>
          PAYMENT STATUS
        </Text>

        <Text style={styles.status}>
          {order.paymentStatus || 'Not charged'}
        </Text>
      </View>

      <Text style={styles.notice}>
        This is a demonstration receipt.
        No real payment has been processed.
        This is not a fiscal receipt.
      </Text>

      <PrimaryButton
        title="Continue shopping"
        onPress={() =>
          navigation.navigate('Main', {
            screen: 'Home',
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

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    alignItems: 'center',
    marginVertical: 20,
  },

  brand: {
    fontSize: 26,
    letterSpacing: 4,
    color: COLORS.gold,
    marginTop: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: '300',
    color: COLORS.brown,
    marginVertical: 10,
  },

  subtitle: {
    fontSize: 13,
    color: COLORS.muted,
    marginVertical: 5,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
  },

  heading: {
    fontSize: 20,
    color: COLORS.brown,
    fontWeight: '600',
    marginBottom: 15,
  },

  label: {
    fontSize: 11,
    letterSpacing: 1,
    color: COLORS.muted,
    marginTop: 14,
    marginBottom: 5,
  },

  value: {
    fontSize: 15,
    color: COLORS.brown,
  },

  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },

  product: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 15,
  },

  symbol: {
    fontSize: 28,
  },

  price: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.brown,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },

  total: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.brown,
  },

  status: {
    fontSize: 15,
    color: COLORS.muted,
    fontWeight: '600',
  },

  notice: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginVertical: 20,
  },

  empty: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
});