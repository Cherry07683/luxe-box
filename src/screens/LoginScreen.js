import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { useShop } from '../context/ShopContext';
import PrimaryButton from '../components/PrimaryButton';

export default function LoginScreen({ navigation }) {
  const { dispatch } = useShop();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const signIn = () => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');

    dispatch({
      type: 'SIGN_IN',
      payload: {
        name: normalizedEmail.split('@')[0],
        email: normalizedEmail,
      },
    });

    navigation.goBack();
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Ionicons
          name="person-circle-outline"
          size={80}
          color={COLORS.gold}
        />

        <Text style={styles.brand}>LuxÉ Box</Text>
        <Text style={styles.title}>Welcome back</Text>

        <Text style={styles.subtitle}>
          Discover the art of thoughtful gifting.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>EMAIL ADDRESS</Text>

        <TextInput
          style={styles.input}
          placeholder="example@email.com"
          placeholderTextColor={COLORS.muted}
          value={email}
          onChangeText={value => {
            setEmail(value);
            setError('');
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <PrimaryButton
          title="Sign in (Demo)"
          onPress={signIn}
        />

        <Pressable
          style={styles.link}
          onPress={() => navigation.replace('Register')}
        >
          <Text style={styles.linkText}>
            New to LuxÉ Box? Create an account
          </Text>
        </Pressable>
      </View>

      <Text style={styles.notice}>
        Demo access only. No password or real authentication
        is required. Please use a fictional email address.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginVertical: 35,
  },
  brand: {
    fontSize: 25,
    letterSpacing: 4,
    color: COLORS.gold,
    marginTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '300',
    color: COLORS.brown,
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 10,
  },
  card: {
    padding: 22,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: {
    fontSize: 12,
    letterSpacing: 1,
    color: COLORS.muted,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 15,
    color: COLORS.text,
    fontSize: 16,
    marginBottom: 20,
  },
  error: {
    color: COLORS.error,
    marginBottom: 15,
    fontSize: 13,
  },
  link: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: COLORS.brown,
    fontSize: 13,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  notice: {
    fontSize: 12,
    lineHeight: 19,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 25,
  },
});