export const FREE_SHIPPING_THRESHOLD = 99
export const FLAT_SHIPPING_RATE = 2

/**
 * Calculates shipping charge from eligible merchandise subtotal after discounts.
 * - Subtotal < $99 (and > $0) => $2.00
 * - Subtotal >= $99 => $0.00 (Free Shipping)
 */
export function calculateShipping(eligibleSubtotal) {
  const amount = Number(eligibleSubtotal) || 0
  if (amount <= 0) return 0
  return amount < FREE_SHIPPING_THRESHOLD ? FLAT_SHIPPING_RATE : 0
}

/**
 * Calculates authoritative order totals from merchandise subtotal and optional discount.
 */
export function calculateOrderTotals(subtotal, discount = 0) {
  const safeSubtotal = Math.max(0, Number(subtotal) || 0)
  const safeDiscount = Math.min(safeSubtotal, Math.max(0, Number(discount) || 0))
  const eligibleSubtotal = Number((safeSubtotal - safeDiscount).toFixed(2))
  const shipping = calculateShipping(eligibleSubtotal)
  const tax = 0
  const total = Number((eligibleSubtotal + shipping + tax).toFixed(2))

  return {
    subtotal: Number(safeSubtotal.toFixed(2)),
    discount: Number(safeDiscount.toFixed(2)),
    eligibleSubtotal,
    shipping,
    tax,
    total,
    isFreeShipping: eligibleSubtotal >= FREE_SHIPPING_THRESHOLD,
    amountForFreeShipping:
      eligibleSubtotal > 0 && eligibleSubtotal < FREE_SHIPPING_THRESHOLD
        ? Number((FREE_SHIPPING_THRESHOLD - eligibleSubtotal).toFixed(2))
        : 0
  }
}
