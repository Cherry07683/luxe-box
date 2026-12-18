import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useState,
} from 'react';

import AsyncStorage from
  '@react-native-async-storage/async-storage';

const ShopContext = createContext(null);

const initialState = {
  cart: [],
  favorites: [],
  orders: [],
  profile: null,
};

export function shopReducer(state, action) {
  switch (action.type) {
    case 'RESTORE':
      return {
        ...initialState,
        ...action.payload,
        orders: Array.isArray(action.payload.orders)
          ? action.payload.orders
          : [],
      };

    case 'TOGGLE_FAVORITE': {
      const product = action.payload;

      const exists = state.favorites.some(
        item => item.id === product.id
      );

      return {
        ...state,
        favorites: exists
          ? state.favorites.filter(
              item => item.id !== product.id
            )
          : [...state.favorites, product],
      };
    }

    case 'ADD_TO_CART': {
      const product = action.payload;

      const exists = state.cart.find(
        item => item.id === product.id
      );

      return {
        ...state,
        cart: exists
          ? state.cart.map(item =>
              item.id === product.id
                ? {
                    ...item,
                    quantity: item.quantity + 1,
                  }
                : item
            )
          : [...state.cart, { ...product, quantity: 1 }],
      };
    }

    case 'DECREASE':
      return {
        ...state,
        cart: state.cart
          .map(item =>
            item.id === action.payload
              ? {
                  ...item,
                  quantity: item.quantity - 1,
                }
              : item
          )
          .filter(item => item.quantity > 0),
      };

    case 'REMOVE':
      return {
        ...state,
        cart: state.cart.filter(
          item => item.id !== action.payload
        ),
      };

    case 'PLACE_ORDER':
      return {
        ...state,
        orders: [action.payload, ...state.orders],
        cart: [],
      };

    case 'SIGN_IN':
      return {
        ...state,
        profile: action.payload,
      };

    case 'SIGN_OUT':
      return {
        ...state,
        profile: null,
      };

    case 'CLEAR_CART':
      return {
        ...state,
        cart: [],
      };

    default:
      return state;
  }
}

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(
    shopReducer,
    initialState
  );

  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    async function restore() {
      try {
        const saved = await AsyncStorage.getItem(
          'luxe-shop'
        );

        if (saved) {
          const parsed = JSON.parse(saved);

          if (
            Array.isArray(parsed.cart) &&
            Array.isArray(parsed.favorites)
          ) {
            dispatch({
              type: 'RESTORE',
              payload: parsed,
            });
          }
        }
      } catch {
        setStorageError(
          'Unable to restore saved data.'
        );
      } finally {
        setReady(true);
      }
    }

    restore();
  }, []);

  useEffect(() => {
    if (!ready) return;

    AsyncStorage.setItem(
      'luxe-shop',
      JSON.stringify(state)
    ).catch(() => {
      setStorageError(
        'Unable to save your changes.'
      );
    });
  }, [state, ready]);

  const total = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <ShopContext.Provider
      value={{
        ...state,
        dispatch,
        total,
        ready,
        storageError,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error(
      'useShop requires ShopProvider'
    );
  }

  return context;
}