import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';

import { COLORS } from '../theme/colors';
import { useShop } from '../context/ShopContext';
import PrimaryButton from '../components/PrimaryButton';
import { validateOrder } from '../utils/validation';

export default function CartScreen({ navigation }) {
  const { cart, total, dispatch } = useShop();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [paymentMethod, setPaymentMethod] =
    useState('Card');

  function checkout() {
    const validationError = validateOrder(
      name,
      phone,
      address
    );

    setError(validationError);

    if (validationError || !cart.length) return;

    const order = {
      id: `LUX-${Date.now()}`,
      date: new Date().toISOString(),
      customer: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      message: message.trim(),
      items: cart.map(item => ({ ...item })),
      total,
      paymentMethod,
      paymentStatus: 'Not charged',
      status: 'Confirmed',
    };

    Alert.alert(
      'Confirm demo order',
      `Total: ${total.toLocaleString()} ₸. No real payment will be taken.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Confirm',
          onPress: () => {
            dispatch({
              type: 'PLACE_ORDER',
              payload: order,
            });

            setName('');
            setPhone('');
            setAddress('');
            setMessage('');
            setError('');

            navigation.navigate('Receipt', {
              orderId: order.id,
            });
          },
        },
      ]
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 20 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>
        Your shopping bag
      </Text>

      {cart.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🛍️</Text>

          <Text style={styles.empty}>
            Your bag is waiting for something beautiful.
          </Text>

          <Text style={styles.notice}>
            Discover our curated luxury gift boxes.
          </Text>
        </View>
      ) : (
        <>
          {cart.map(item => (
            <View key={item.id} style={styles.card}>
              <Text style={{ fontSize: 42 }}>
                {item.symbol}
              </Text>

              <View style={{ flex: 1 }}>
                <Text style={styles.name}>
                  {item.name}
                </Text>

                <Text style={styles.price}>
                  {(item.price * item.quantity)
                    .toLocaleString()} ₸
                </Text>

                <View style={styles.controls}>
                  <Pressable
                    style={styles.control}
                    onPress={() =>
                      dispatch({
                        type: 'DECREASE',
                        payload: item.id,
                      })
                    }
                  >
                    <Text>−</Text>
                  </Pressable>

                  <Text>{item.quantity}</Text>

                  <Pressable
                    style={styles.control}
                    onPress={() =>
                      dispatch({
                        type: 'ADD_TO_CART',
                        payload: item,
                      })
                    }
                  >
                    <Text>+</Text>
                  </Pressable>

                  <Pressable
                    onPress={() =>
                      dispatch({
                        type: 'REMOVE',
                        payload: item.id,
                      })
                    }
                  >
                    <Text style={{ color: COLORS.error }}>
                      Remove
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ))}

          <View style={styles.summary}>
            <Text style={styles.heading}>
              Order summary
            </Text>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                Subtotal
              </Text>

              <Text style={styles.summaryValue}>
                {total.toLocaleString()} ₸
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                Demo delivery
              </Text>

              <Text style={styles.summaryValue}>
                0 ₸
              </Text>
            </View>

            <View style={styles.separator} />

            <Text style={styles.total}>
              Total: {total.toLocaleString()} ₸
            </Text>
          </View>

          <Text style={styles.heading}>
            Delivery details
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Full name"
            placeholderTextColor={COLORS.muted}
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Phone number"
            placeholderTextColor={COLORS.muted}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />

          <TextInput
            style={styles.input}
            placeholder="Delivery address"
            placeholderTextColor={COLORS.muted}
            value={address}
            onChangeText={setAddress}
          />

          <TextInput
            style={[styles.input, { minHeight: 90 }]}
            placeholder="Personal gift message (optional)"
            placeholderTextColor={COLORS.muted}
            multiline
            value={message}
            onChangeText={setMessage}
          />

          <Text style={styles.heading}>
            Payment method
          </Text>

          {['Card', 'Kaspi', 'Cash on delivery'].map(
            method => (
              <Pressable
                key={method}
                accessibilityRole="radio"
                accessibilityState={{
                  checked: paymentMethod === method,
                }}
                style={[
                  styles.paymentOption,
                  paymentMethod === method &&
                    styles.paymentSelected,
                ]}
                onPress={() => setPaymentMethod(method)}
              >
                <Text style={styles.paymentText}>
                  {method === 'Card'
                    ? '💳'
                    : method === 'Kaspi'
                    ? '📱'
                    : '💵'}{' '}
                  {method} (Demo)
                </Text>

                <Text style={styles.radio}>
                  {paymentMethod === method ? '●' : '○'}
                </Text>
              </Pressable>
            )
          )}

          {!!error && (
            <Text style={styles.error}>
              {error}
            </Text>
          )}

          <PrimaryButton
            title="Place demo order"
            onPress={checkout}
          />

          <Text style={styles.notice}>
            This is a demonstration checkout.
            No real payment or delivery will occur.
          </Text>
        </>
      )}
    </ScrollView>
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
    marginBottom: 24,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },

  name: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.brown,
  },

  price: {
    color: COLORS.muted,
    marginVertical: 8,
  },

  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  control: {
    backgroundColor: COLORS.border,
    borderRadius: 8,
    padding: 10,
  },

  summary: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginVertical: 20,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  summaryLabel: {
    fontSize: 15,
    color: COLORS.muted,
  },

  summaryValue: {
    fontSize: 15,
    color: COLORS.brown,
    fontWeight: '600',
  },

  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 10,
  },

  total: {
    fontSize: 24,
    color: COLORS.brown,
    fontWeight: '600',
    marginTop: 10,
  },

  heading: {
    fontSize: 22,
    color: COLORS.brown,
    marginBottom: 16,
    marginTop: 10,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    color: COLORS.text,
  },

  paymentOption: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  paymentSelected: {
    borderColor: COLORS.gold,
    backgroundColor: '#F5EBDD',
  },

  paymentText: {
    fontSize: 16,
    color: COLORS.brown,
  },

  radio: {
    fontSize: 20,
    color: COLORS.gold,
  },

  error: {
    color: COLORS.error,
    marginBottom: 10,
  },

  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
  },

  emptyIcon: {
    fontSize: 65,
    marginBottom: 20,
  },

  empty: {
    textAlign: 'center',
    color: COLORS.brown,
    fontSize: 18,
  },

  notice: {
    color: COLORS.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 20,
    lineHeight: 19,
  },
});