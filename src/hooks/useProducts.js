import { useState, useEffect, useCallback } from 'react';
import { PRODUCTS } from '../data/products';
import { fetchExchangeRate } from '../services/api';

export default function useProducts() {
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const result = await fetchExchangeRate();
      setRate(result);
    } catch {
      setError('Exchange rate unavailable. Please retry.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return {
    products: PRODUCTS,
    rate,
    loading,
    error,
    reload,
  };
}