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

export default function RegisterScreen({ navigation }) {
  const { dispatch } = useShop();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState('');

  const register = () => {
    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 2) {
      setError('Please enter a valid full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!accepted) {
      setError('Please confirm that this is a demo account.');
      return;
    }

    setError('');

    dispatch({
      type: 'SIGN_IN',
      payload: {
        name: normalizedName,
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
          name="gift-outline"
          size={70}
          color={COLORS.gold}
        />

        <Text style={styles.brand}>LuxÉ Box</Text>

        <Text style={styles.title}>Become a member</Text>

        <Text style={styles.subtitle}>
          Your journey into elegant gifting begins here.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>FULL NAME</Text>

        <TextInput
          style={styles.input}
          placeholder="Your full name"
          placeholderTextColor={COLORS.muted}
          value={name}
          onChangeText={value => {
            setName(value);
            setError('');
          }}
          autoCapitalize="words"
        />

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

        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: accepted }}
          style={styles.checkboxRow}
          onPress={() => {
            setAccepted(!accepted);
            setError('');
          }}
        >
          <Ionicons
            name={accepted ? 'checkbox' : 'square-outline'}
            size={24}
            color={COLORS.gold}
          />

          <Text style={styles.checkboxText}>
            I understand that this is a demonstration account
            stored locally on this device.
          </Text>
        </Pressable>

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <PrimaryButton
          title="Create demo account"
          onPress={register}
        />

        <Pressable
          style={styles.link}
          onPress={() => navigation.replace('Login')}
        >
          <Text style={styles.linkText}>
            Already a member? Sign in
          </Text>
        </Pressable>
      </View>

      <Text style={styles.notice}>
        No real account is created on a server.
        Please use fictional personal information.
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
    marginVertical: 25,
  },
  brand: {
    fontSize: 25,
    letterSpacing: 4,
    color: COLORS.gold,
    marginTop: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: '300',
    color: COLORS.brown,
    marginTop: 18,
    textAlign: 'center',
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
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  checkboxText: {
    flex: 1,
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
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