import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from
  'react-native-safe-area-context';

import {
  ShopProvider,
  useShop,
} from './src/context/ShopContext';

import AppNavigator from './src/navigation/AppNavigator';
import { COLORS } from './src/theme/colors';

function AppContent() {
  const { ready, storageError } = useShop();

  if (!ready) {
    return (
      <View style={styles.loading}>
        <Text style={styles.brand}>LuxÉ Box</Text>
        <ActivityIndicator color={COLORS.gold} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="dark" />

      <AppNavigator />

      {!!storageError && (
        <Text style={styles.error}>
          {storageError}
        </Text>
      )}
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ShopProvider>
        <AppContent />
      </ShopProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  brand: {
    fontSize: 40,
    color: COLORS.brown,
    marginBottom: 24,
  },
  error: {
    color: '#FFFFFF',
    backgroundColor: COLORS.error,
    padding: 10,
    textAlign: 'center',
  },
});