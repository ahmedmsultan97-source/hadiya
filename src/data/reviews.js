// تقييمات تجريبية للعرض فقط (Demo data) — مفتاحها رقم المنتج
export const seedReviews = {
  1: [
    {
      name: "سارة",
      rating: 5,
      text: "البوكس تحفة والتغليف شيك جدًا، صاحبتي انبسطت أوي!",
      date: "2026-12-01",
    },
    {
      name: "منى",
      rating: 4,
      text: "جميل ونفس الصورة، بس التوصيل أخد يومين زيادة.",
      date: "2026-12-03",
    },
  ],
  2: [
    {
      name: "كريم",
      rating: 5,
      text: "هدية تخرج محترمة، القلم والدفتر خامتهم ممتازة.",
      date: "2026-11-28",
    },
  ],
  4: [
    {
      name: "هبة",
      rating: 5,
      text: "أحلى شوكولاتة دقتها من زمان.",
      date: "2026-12-05",
    },
    {
      name: "عمر",
      rating: 5,
      text: "طعمها فاخر فعلًا وتستاهل سعرها.",
      date: "2026-12-06",
    },
  ],
  9: [
    {
      name: "يوسف",
      rating: 4,
      text: "قهوة ريحتها وطعمها ممتازين لمحبي القهوة.",
      date: "2026-12-02",
    },
  ],
};

export function averageRating(reviews) {
  if (!reviews || reviews.length === 0) return 0;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}

export function starsText(rating) {
  const full = Math.round(rating);
  return "⭐".repeat(full) + "☆".repeat(5 - full);
}
