import { describe, expect, it } from 'vitest';
import {
  DELIVERY_METHODS,
  calculateTotals,
  createOrderArray,
  formatMoney,
} from './cart';

function item(price, quantity = 1, id = `product-${price}`) {
  return {
    product: {
      id,
      name: 'Yumbox 21 сет',
      variant: 'класичний',
      weight: 500,
      price,
      oldPrice: 1500,
    },
    quantity,
  };
}

describe('calculateTotals', () => {
  it('counts quantities and sums the cart below the discount threshold', () => {
    const totals = calculateTotals([item(799, 1, 'a'), item(100, 2, 'b')]);

    expect(totals.itemCount).toBe(3);
    expect(totals.subtotal).toBe(999);
    expect(totals.discount).toBe(0);
    expect(totals.delivery).toBe(50);
    expect(totals.total).toBe(1049);
    expect(totals.discountApplied).toBe(false);
    expect(totals.remainingForDiscount).toBe(1);
  });

  it('applies 10% from exactly 1 000 грн', () => {
    const totals = calculateTotals([item(500, 2)]);

    expect(totals.subtotal).toBe(1000);
    expect(totals.discount).toBe(100);
    expect(totals.total).toBe(950);
    expect(totals.discountApplied).toBe(true);
  });

  it('calculates the 2 397 грн case correctly, including delivery', () => {
    const totals = calculateTotals([item(799, 3)]);

    expect(totals.subtotal).toBe(2397);
    expect(totals.discount).toBe(239.7);
    expect(totals.delivery).toBe(50);
    expect(totals.total).toBe(2207.3);
  });

  it('does not charge delivery for pickup', () => {
    const totals = calculateTotals([item(799, 2)], DELIVERY_METHODS.pickup);

    expect(totals.delivery).toBe(0);
    expect(totals.total).toBe(1438.2);
  });

  it('returns zeros for an empty cart', () => {
    const totals = calculateTotals([]);

    expect(totals).toMatchObject({
      itemCount: 0,
      subtotal: 0,
      discount: 0,
      delivery: 0,
      total: 0,
      discountApplied: false,
    });
  });
});

describe('formatMoney', () => {
  it('formats integer and fractional amounts in Ukrainian style', () => {
    expect(formatMoney(799)).toBe('799 грн');
    expect(formatMoney(1488.2)).toBe('1 488,20 грн');
    expect(formatMoney(239.7, '₴')).toBe('239,70 ₴');
  });
});

describe('createOrderArray', () => {
  it('creates a plain array for console output', () => {
    const order = createOrderArray([item(799, 2, 'set-21')]);

    expect(Array.isArray(order)).toBe(true);
    expect(order).toEqual([
      {
        id: 'set-21',
        name: 'Yumbox 21 сет',
        variant: 'класичний',
        weight: 500,
        price: 799,
        quantity: 2,
        lineTotal: 1598,
      },
    ]);
  });
});
