import { render, screen, fireEvent } from '@testing-library/react';
import { test, expect, vi } from 'vitest';
import ButtonCustom from './components/ButtonCustom/button-custom.component';
import { addCartItem } from './contexts/cart.context';

test('the custom button invokes its click handler', () => {
  const onClick = vi.fn();
  render(<ButtonCustom onClick={onClick}>Add to cart</ButtonCustom>);
  fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }));
  expect(onClick).toHaveBeenCalledOnce();
});
test('adding the same product increases quantity without mutating the original cart', () => {
  const product = { id: 1, price: 99 };
  const initial = addCartItem([], product);
  expect(addCartItem(initial, product)).toEqual([{ ...product, quantity: 2 }]);
  expect(initial).toEqual([{ ...product, quantity: 1 }]);
});
