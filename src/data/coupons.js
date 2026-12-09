// أكواد خصم تجريبية للعرض فقط (Demo data)
export const coupons = {
  HADIYA10: {
    code: "HADIYA10",
    type: "percent",
    value: 10,
    label: "خصم 10% على طلبك",
  },
  WELCOME50: {
    code: "WELCOME50",
    type: "fixed",
    value: 50,
    min: 500,
    label: "خصم 50 ج لطلبات من 500 ج",
  },
  FREESHIP: { code: "FREESHIP", type: "ship", value: 0, label: "توصيل مجاني" },
};

export function findCoupon(code) {
  if (!code) return null;
  return coupons[code.trim().toUpperCase()] || null;
}

export function couponDiscount(coupon, subtotal) {
  if (!coupon) return 0;
  if (coupon.type === "percent")
    return Math.round((subtotal * coupon.value) / 100);
  if (coupon.type === "fixed")
    return subtotal >= (coupon.min || 0) ? coupon.value : 0;
  return 0;
}

export function couponError(coupon, subtotal) {
  if (!coupon) return "الكود ده مش موجود";
  if (coupon.type === "fixed" && subtotal < (coupon.min || 0)) {
    return `الكود ده لطلبات من ${coupon.min} ج فأكتر`;
  }
  return "";
}
