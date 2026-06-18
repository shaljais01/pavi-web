// Single source of truth for order pricing, used by both the checkout summary
// (display) and the server (the amount actually charged). Keep them identical.

// Free shipping over ₹999; empty cart shows no shipping.
export function shippingFor(subtotal) {
  return subtotal >= 999 || subtotal === 0 ? 0 : 49;
}

// Given priced line items [{ price, qty, ... }], return whole-rupee totals.
export function computeTotals(items) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = shippingFor(subtotal);
  return { subtotal, shipping, total: subtotal + shipping };
}
