export const DISCOUNT_THRESHOLD = 1000;
export const DISCOUNT_RATE = 0.1;
export const DELIVERY_FEE = 50;

export const DELIVERY_METHODS = {
  delivery: 'delivery',
  pickup: 'pickup',
};

export function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateTotals(items, deliveryMethod = DELIVERY_METHODS.delivery) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = roundMoney(
    items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  );
  const discount = subtotal >= DISCOUNT_THRESHOLD ? roundMoney(subtotal * DISCOUNT_RATE) : 0;
  const delivery = items.length === 0 || deliveryMethod === DELIVERY_METHODS.pickup
    ? 0
    : DELIVERY_FEE;
  const total = roundMoney(subtotal - discount + delivery);

  return {
    itemCount,
    subtotal,
    discount,
    delivery,
    total,
    discountApplied: discount > 0,
    remainingForDiscount: Math.max(0, DISCOUNT_THRESHOLD - subtotal),
  };
}

export function formatMoney(value, currency = 'грн') {
  const amount = new Intl.NumberFormat('uk-UA', {
    maximumFractionDigits: 2,
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  })
    .format(value)
    .replace(/\u00A0/g, ' ');

  return currency ? `${amount} ${currency}` : amount;
}

export function createOrderArray(items) {
  return items.map(({ product, quantity }) => ({
    id: product.id,
    name: product.name,
    variant: product.variant,
    weight: product.weight,
    price: product.price,
    quantity,
    lineTotal: roundMoney(product.price * quantity),
  }));
}

export function createOrderNumber() {
  const stamp = Date.now().toString().slice(-6);
  return `YB-${stamp}`;
}
