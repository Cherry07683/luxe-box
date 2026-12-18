import test from 'node:test';
import assert from 'node:assert/strict';
import { validateOrder } from '../src/utils/validation.js';

// Test 1: Valid order
test('Valid order is accepted', () => {
  assert.equal(
    validateOrder('Anna', '77001234567', 'Almaty, Abay 10'),
    ''
  );
});

// Test 2: Empty name
test('Empty name is rejected', () => {
  assert.notEqual(
    validateOrder('', '77001234567', 'Almaty, Abay 10'),
    ''
  );
});

// Test 3: Invalid phone
test('Invalid phone is rejected', () => {
  assert.notEqual(
    validateOrder('Anna', '123', 'Almaty, Abay 10'),
    ''
  );
});

// Test 4: Empty address
test('Empty address is rejected', () => {
  assert.notEqual(
    validateOrder('Anna', '77001234567', ''),
    ''
  );
});

// Test 5: Formatted phone
test('Formatted phone is accepted', () => {
  assert.equal(
    validateOrder('Anna', '+7 (700) 123-45-67', 'Almaty, Abay 10'),
    ''
  );
});
