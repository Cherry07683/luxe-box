import React from 'react';
import {
  render,
  screen,
  fireEvent,
} from '@testing-library/react-native';

import PrimaryButton from '../src/components/PrimaryButton';

describe('PrimaryButton', () => {
  test('renders the correct button title', async () => {
    await render(
      <PrimaryButton
        title="Add to Bag"
        onPress={() => {}}
      />
    );

    expect(screen.getByText('Add to Bag')).toBeTruthy();
  });

  test('calls onPress when pressed', async () => {
    const onPress = jest.fn();

    await render(
      <PrimaryButton
        title="Add to Bag"
        onPress={onPress}
      />
    );

    await fireEvent.press(screen.getByRole('button'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  test('does not call onPress when disabled', async () => {
    const onPress = jest.fn();

    await render(
      <PrimaryButton
        title="Place Order"
        onPress={onPress}
        disabled={true}
      />
    );

    await fireEvent.press(screen.getByRole('button'));

    expect(onPress).not.toHaveBeenCalled();
  });
});