export async function fetchExchangeRate() {
  const response = await fetch(
    'https://open.er-api.com/v6/latest/KZT'
  );

  if (!response.ok) {
    throw new Error('Network request failed');
  }

  const data = await response.json();

  if (!data.rates?.USD) {
    throw new Error('Exchange rate unavailable');
  }

  return data.rates.USD;
}