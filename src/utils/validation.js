export function validateOrder(name, phone, address) {
  if (name.trim().length < 2) {
    return 'Please enter your full name.';
  }

  const digits = phone.replace(/\D/g, '');

  if (digits.length < 10 || digits.length > 15) {
    return 'Please enter a valid phone number.';
  }

  if (address.trim().length < 5) {
    return 'Please enter your delivery address.';
  }

  return '';
}