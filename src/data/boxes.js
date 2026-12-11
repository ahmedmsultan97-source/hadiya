// أسعار تجريبية / استرشادية للعرض فقط (Demo data)
export const boxes = [
  {
    id: 1,
    name: "بوكس عيد ميلاد لصديقة",
    nameEn: "Birthday Box for a Friend",
    occasion: "عيد ميلاد",
    emoji: "🎂",
    image: "/images/p01.jpg",
    items: [
      { name: "شمعة معطرة", nameEn: "Scented Candle", price: 110 },
      { name: "مج مميز", nameEn: "Special Mug", price: 180 },
      { name: "شوكولاتة فاخرة", nameEn: "Premium Chocolate", price: 220 },
      { name: "كارت + تغليف", nameEn: "Card + Wrapping", price: 100 },
    ],
    get total() {
      return this.items.reduce((sum, item) => sum + item.price, 0);
    },
  },
  {
    id: 2,
    name: "بوكس تخرج",
    nameEn: "Graduation Box",
    occasion: "تخرج",
    emoji: "🎓",
    image: "/images/p02.jpg",
    items: [
      { name: "قلم أنيق", nameEn: "Elegant Pen", price: 120 },
      { name: "دفتر جلد", nameEn: "Leather Notebook", price: 340 },
      { name: "مج", nameEn: "Mug", price: 180 },
      { name: "شوكولاتة", nameEn: "Chocolate", price: 220 },
      { name: "كارت + تغليف", nameEn: "Card + Wrapping", price: 100 },
    ],
    get total() {
      return this.items.reduce((sum, item) => sum + item.price, 0);
    },
  },
  {
    id: 3,
    name: "بوكس عيد الأم",
    nameEn: "Mother's Day Box",
    occasion: "عيد الأم",
    emoji: "💐",
    image: "/images/p03.jpg",
    items: [
      { name: "ورد مجفف", nameEn: "Dried Flowers", price: 150 },
      { name: "كريم عناية", nameEn: "Care Cream", price: 180 },
      { name: "شمعة", nameEn: "Candle", price: 110 },
      { name: "شوكولاتة", nameEn: "Chocolate", price: 220 },
      { name: "كارت + تغليف", nameEn: "Card + Wrapping", price: 100 },
    ],
    get total() {
      return this.items.reduce((sum, item) => sum + item.price, 0);
    },
  },
  {
    id: 4,
    name: "بوكس عيد الحب",
    nameEn: "Valentine's Box",
    occasion: "عيد الحب",
    emoji: "❤️",
    image: "/images/p32.jpg",
    items: [
      { name: "وردة محفوظة", nameEn: "Preserved Rose", price: 95 },
      {
        name: "علبة شوكولاتة مشكلة",
        nameEn: "Assorted Chocolate Box",
        price: 320,
      },
      { name: "عطر مسك", nameEn: "Musk Perfume", price: 230 },
      { name: "كارت + تغليف", nameEn: "Card + Wrapping", price: 100 },
    ],
    get total() {
      return this.items.reduce((sum, item) => sum + item.price, 0);
    },
  },
  {
    id: 5,
    name: "بوكس مولود جديد",
    nameEn: "New Baby Box",
    occasion: "مولود جديد",
    emoji: "👶",
    image: "/images/p33.jpg",
    items: [
      { name: "دبدوب صغير", nameEn: "Small Teddy Bear", price: 155 },
      { name: "شمعة معطرة", nameEn: "Scented Candle", price: 110 },
      { name: "شوكولاتة بالبندق", nameEn: "Hazelnut Chocolate", price: 160 },
      { name: "كارت + تغليف", nameEn: "Card + Wrapping", price: 100 },
    ],
    get total() {
      return this.items.reduce((sum, item) => sum + item.price, 0);
    },
  },
  {
    id: 6,
    name: "بوكس خطوبة",
    nameEn: "Engagement Box",
    occasion: "خطوبة",
    emoji: "💍",
    image: "/images/p34.jpg",
    items: [
      { name: "سلسلة ذهبية بسيطة", nameEn: "Simple Gold Necklace", price: 210 },
      { name: "عطر صغير", nameEn: "Mini Perfume", price: 199 },
      {
        name: "باقة ورد صناعي",
        nameEn: "Artificial Flower Bouquet",
        price: 190,
      },
      { name: "كارت + تغليف", nameEn: "Card + Wrapping", price: 100 },
    ],
    get total() {
      return this.items.reduce((sum, item) => sum + item.price, 0);
    },
  },
];

export default boxes;
