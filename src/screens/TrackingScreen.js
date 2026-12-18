import React, { useState, useEffect } from 'react';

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

const STEPS = [
  {
    title: 'Order confirmed',
    description: 'Your order has been received.',
    icon: 'checkmark-circle-outline',
  },
  {
    title: 'Preparing your gift',
    description: 'Your gift box is being prepared.',
    icon: 'gift-outline',
  },
  {
    title: 'Out for delivery',
    description: 'Your gift is on its way.',
    icon: 'car-outline',
  },
  {
    title: 'Delivered',
    description: 'Your gift has arrived.',
    icon: 'home-outline',
  },
];

export default function TrackingScreen({
  route,
  navigation,
}) {
  const { orders } = useShop();

  const order = orders.find(
    item => item.id === route.params?.orderId
  );

  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!order) {
    return (
      <View style={styles.container}>
        <Text style={styles.subtitle}>
          Order not found.
        </Text>
      </View>
    );
  }

  const elapsed = Math.max(
    0,
    now - new Date(order.date).getTime()
  );

  const currentStep = Math.min(
    STEPS.length - 1,
    Math.floor(elapsed / 30000)
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 20 }}
    >
      <Text style={styles.brand}>LuxÉ Box</Text>

      <Text style={styles.title}>
        Track your order
      </Text>

      <Text style={styles.subtitle}>
        Follow your gift's journey.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          ORDER NUMBER
        </Text>

        <Text style={styles.value}>
          {order.id}
        </Text>

        <Text style={styles.label}>
          ORDER DATE
        </Text>

        <Text style={styles.value}>
          {new Date(order.date).toLocaleString()}
        </Text>

        <Text style={styles.label}>
          DELIVERY ADDRESS
        </Text>

        <Text style={styles.value}>
          {order.address || 'Not specified'}
        </Text>

        <Text style={styles.label}>
          CURRENT DEMO STATUS
        </Text>

        <Text style={styles.status}>
          {STEPS[currentStep].title}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Delivery progress
        </Text>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${
                  ((currentStep + 1) / STEPS.length) * 100
                }%`,
              },
            ]}
          />
        </View>

        {STEPS.map((step, index) => {
          const completed = index <= currentStep;

          return (
            <View key={step.title} style={styles.step}>
              <View
                style={[
                  styles.iconContainer,
                  completed && styles.activeIcon,
                ]}
              >
                <Ionicons
                  name={step.icon}
                  size={26}
                  color={
                    completed
                      ? '#FFFFFF'
                      : COLORS.muted
                  }
                />
              </View>

              <View style={styles.stepContent}>
                <Text
                  style={[
                    styles.stepTitle,
                    completed && styles.activeTitle,
                  ]}
                >
                  {step.title}
                </Text>

                <Text style={styles.stepDescription}>
                  {completed
                    ? step.description
                    : 'Pending'}
                </Text>
              </View>

              {completed && (
                <Ionicons
                  name="checkmark-circle"
                  size={22}
                  color={COLORS.success}
                />
              )}
            </View>
          );
        })}
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Order details
        </Text>

        {order.items.map(item => (
          <View key={item.id} style={styles.product}>
            <Text style={styles.productIcon}>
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

            <Text style={styles.value}>
              {(item.price * item.quantity)
                .toLocaleString()} ₸
            </Text>
          </View>
        ))}

        <View style={styles.separator} />

        <Text style={styles.total}>
          Total: {order.total.toLocaleString()} ₸
        </Text>
      </View>

      <PrimaryButton
        title="View receipt"
        onPress={() =>
          navigation.navigate('Receipt', {
            orderId: order.id,
          })
        }
      />

      <Text style={styles.notice}>
        Demo tracking. Statuses are simulated
        every 30 seconds. No actual shipment
        or courier tracking is provided.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  brand: {
    fontSize: 18,
    letterSpacing: 3,
    color: COLORS.gold,
    marginBottom: 10,
  },

  title: {
    fontSize: 32,
    color: COLORS.brown,
    fontWeight: '300',
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: 14,
    marginVertical: 6,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    marginVertical: 12,
  },

  label: {
    fontSize: 11,
    color: COLORS.muted,
    letterSpacing: 1,
    marginTop: 12,
    marginBottom: 6,
  },

  value: {
    fontSize: 15,
    color: COLORS.brown,
    fontWeight: '500',
  },

  status: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.success,
    marginTop: 5,
  },

  heading: {
    fontSize: 22,
    color: COLORS.brown,
    marginBottom: 20,
  },

  progressTrack: {
    height: 7,
    backgroundColor: COLORS.border,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 25,
  },

  progressFill: {
    height: '100%',
    backgroundColor: COLORS.gold,
    borderRadius: 10,
  },

  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeIcon: {
    backgroundColor: COLORS.brown,
  },

  stepContent: {
    flex: 1,
  },

  stepTitle: {
    fontSize: 16,
    color: COLORS.muted,
    fontWeight: '600',
  },

  activeTitle: {
    color: COLORS.brown,
  },

  stepDescription: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 5,
    lineHeight: 18,
  },

  product: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 15,
  },

  productIcon: {
    fontSize: 32,
  },

  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 15,
  },

  total: {
    fontSize: 23,
    color: COLORS.brown,
    fontWeight: '600',
  },

  notice: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.muted,
    textAlign: 'center',
    marginVertical: 20,
  },
});