// One coupon table for both the coupon check (/api/coupons/validate) and the order API,
// so the discount the customer sees is the discount that is saved on the order.
export const activeCoupons: Record<string, { discount: number; type: "FIXED" | "PERCENT"; minOrder: number }> = {
  ALORON50: { discount: 50, type: "FIXED", minOrder: 500 },
  ALORON100: { discount: 100, type: "FIXED", minOrder: 1000 },
  ALORON10: { discount: 10, type: "PERCENT", minOrder: 1000 },
};

/** Discount for `code` on `amount` (subtotal + delivery fee), or null if the coupon does not apply. */
export function couponDiscount(code: string | undefined | null, amount: number): { code: string; discount: number } | null {
  if (!code) return null;
  const key = code.trim().toUpperCase();
  const coupon = activeCoupons[key];
  if (!coupon || amount < coupon.minOrder) return null;
  const raw = coupon.type === "PERCENT" ? (amount * coupon.discount) / 100 : coupon.discount;
  return { code: key, discount: Math.min(Math.max(raw, 0), amount) };
}
