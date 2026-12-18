import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useShop } from '../context/ShopContext';
import { COLORS } from '../theme/colors';
import PrimaryButton from '../components/PrimaryButton';

export default function ProfileScreen({ navigation }) {
  const { profile, orders, favorites, dispatch } = useShop();

  const signOut = () => {
    Alert.alert(
      'Sign out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign out',
          style: 'destructive',
          onPress: () => dispatch({ type: 'SIGN_OUT' }),
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons
            name="person-outline"
            size={48}
            color={COLORS.gold}
          />
        </View>

        <Text style={styles.brand}>LuxÉ Box</Text>

        <Text style={styles.title}>
          {profile ? profile.name : 'Welcome to LuxÉ Box'}
        </Text>

        <Text style={styles.subtitle}>
          {profile
            ? profile.email
            : 'A little luxury in every moment.'}
        </Text>
      </View>

      {profile ? (
        <View style={styles.card}>
          <Text style={styles.heading}>Personal information</Text>

          <Text style={styles.label}>FULL NAME</Text>
          <Text style={styles.value}>{profile.name}</Text>

          <Text style={styles.label}>EMAIL ADDRESS</Text>
          <Text style={styles.value}>{profile.email}</Text>

          <Text style={styles.label}>ACCOUNT TYPE</Text>
          <Text style={styles.value}>Demo account</Text>
        </View>
      ) : (
        <View style={styles.card}>
          <PrimaryButton
            title="Sign in"
            onPress={() => navigation.navigate('Login')}
          />

          <View style={styles.space} />

          <PrimaryButton
            title="Create an account"
            onPress={() => navigation.navigate('Register')}
          />
        </View>
      )}

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Ionicons
            name="cube-outline"
            size={28}
            color={COLORS.gold}
          />
          <Text style={styles.number}>{orders.length}</Text>
          <Text style={styles.subtitle}>Orders</Text>
        </View>

        <View style={styles.stat}>
          <Ionicons
            name="heart-outline"
            size={28}
            color={COLORS.gold}
          />
          <Text style={styles.number}>{favorites.length}</Text>
          <Text style={styles.subtitle}>Favorites</Text>
        </View>
      </View>

      <PrimaryButton
        title="My orders"
        onPress={() =>
          navigation.navigate('Main', { screen: 'Orders' })
        }
      />

      <View style={styles.space} />

      <PrimaryButton
        title="My favorites"
        onPress={() =>
          navigation.navigate('Main', { screen: 'Favorites' })
        }
      />

      {profile && (
        <View style={{ marginTop: 15 }}>
          <PrimaryButton title="Sign out" onPress={signOut} />
        </View>
      )}

      <Text style={styles.notice}>
        Demo profile. Orders and preferences are stored locally
        on this device. No secure authentication is provided.
      </Text>

      <Text style={styles.footer}>LuxÉ Box · Version 1.0.0</Text>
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
    marginVertical: 25,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: COLORS.gold,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  brand: {
    color: COLORS.gold,
    fontSize: 20,
    letterSpacing: 4,
    marginTop: 20,
  },
  title: {
    color: COLORS.brown,
    fontSize: 26,
    fontWeight: '300',
    textAlign: 'center',
    marginTop: 12,
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  card: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 20,
  },
  heading: {
    fontSize: 20,
    color: COLORS.brown,
    fontWeight: '600',
  },
  label: {
    fontSize: 11,
    color: COLORS.muted,
    letterSpacing: 1,
    marginTop: 18,
  },
  value: {
    fontSize: 16,
    color: COLORS.brown,
    marginTop: 6,
  },
  stats: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
  },
  number: {
    fontSize: 26,
    color: COLORS.brown,
    marginTop: 10,
  },
  space: {
    height: 12,
  },
  notice: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 25,
  },
  footer: {
    color: COLORS.gold,
    textAlign: 'center',
    marginTop: 20,
    fontSize: 12,
  },
});