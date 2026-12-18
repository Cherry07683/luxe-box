import React from 'react';

import { NavigationContainer } from
  '@react-navigation/native';

import { createNativeStackNavigator } from
  '@react-navigation/native-stack';

import { createBottomTabNavigator } from
  '@react-navigation/bottom-tabs';

import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '../theme/colors';
import { useShop } from '../context/ShopContext';

import HomeScreen from '../screens/HomeScreen';
import ExploreScreen from '../screens/ExploreScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import CartScreen from '../screens/CartScreen';
import DetailsScreen from '../screens/DetailsScreen';
import OrdersScreen from '../screens/OrdersScreen';
import TrackingScreen from '../screens/TrackingScreen';
import ReceiptScreen from '../screens/ReceiptScreen';
import ProfileScreen from '../screens/ProfileScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const ICONS = {
  Home: 'home-outline',
  Explore: 'search-outline',
  Favorites: 'heart-outline',
  Bag: 'bag-handle-outline',
  Orders: 'cube-outline',
  Profile: 'person-outline',
};

function MainTabs() {
  const { cart } = useShop();

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: COLORS.background,
        },

        headerTintColor: COLORS.brown,

        headerTitleStyle: {
          fontWeight: '600',
        },

        tabBarActiveTintColor: COLORS.brown,
        tabBarInactiveTintColor: COLORS.muted,

        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: COLORS.border,
        },

        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '500',
        },

        tabBarIcon: ({ color, size }) => (
          <Ionicons
            name={ICONS[route.name]}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'LuxÉ Box',
          tabBarLabel: 'Home',
        }}
      />

      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
      />

      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
      />

      <Tab.Screen
        name="Bag"
        component={CartScreen}
        options={{
          tabBarBadge: count > 0 ? count : undefined,
          tabBarBadgeStyle: {
            backgroundColor: COLORS.gold,
            color: COLORS.brown,
          },
        }}
      />

      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          title: 'My Orders',
          tabBarLabel: 'Orders',
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'My Profile',
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: COLORS.background,
          },

          headerTintColor: COLORS.brown,

          headerTitleStyle: {
            fontWeight: '600',
          },

          contentStyle: {
            backgroundColor: COLORS.background,
          },

          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="Main"
          component={MainTabs}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{
            title: 'Gift details',
          }}
        />

        <Stack.Screen
          name="Tracking"
          component={TrackingScreen}
          options={{
            title: 'Order tracking',
          }}
        />

        <Stack.Screen
          name="Receipt"
          component={ReceiptScreen}
          options={{
            title: 'Order receipt',
          }}
        />

        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            title: 'Sign in',
          }}
        />

        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{
            title: 'Create an account',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}