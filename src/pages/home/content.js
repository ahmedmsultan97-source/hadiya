// محتوى الصفحة الرئيسية الثابت: مناسبات وآراء وأسئلة وصور
export const occasionKeys = ['عيد ميلاد', 'خطوبة', 'زواج', 'تخرج', 'عيد الأم', 'عيد الحب', 'نجاح', 'مولود جديد']
export const stepNums = ['١', '٢', '٣']


// آراء عملاء وأسئلة شائعة — محتوى تجريبي للعرض
export const TESTIMONIALS = {
  ar: [
    { name: 'سارة م.', occasion: 'بوكس عيد ميلاد', stars: 5, text: 'ركّبت بوكس لصاحبتي في دقيقتين، ووصل متغلف بشكل شيك جدًا والكارت كان لمسة حلوة أوي. أكيد هطلب تاني!' },
    { name: 'محمود ع.', occasion: 'بوكس عيد الأم', stars: 5, text: 'كنت محتار أجيب إيه لماما، البنّاء اقترح بوكس مناسب لميزانيتي بالظبط ووصل في ميعاده. شكرًا هديّة.' },
    { name: 'نورهان س.', occasion: 'بوكس خطوبة', stars: 4, text: 'التغليف والورد كانوا أجمل من الصور، والتوصيل كان سريع. تجربة مريحة من أولها لآخرها.' },
  ],
  en: [
    { name: 'Sara M.', occasion: 'Birthday Box', stars: 5, text: 'Built a box for my friend in two minutes. It arrived beautifully wrapped and the card was such a sweet touch. Definitely ordering again!' },
    { name: 'Mahmoud A.', occasion: "Mother's Day Box", stars: 5, text: 'I had no idea what to get my mom. The builder suggested a box that fit my budget exactly, and it arrived on time. Thank you, Hadiya.' },
    { name: 'Nourhan S.', occasion: 'Engagement Box', stars: 4, text: 'The wrapping and flowers were even prettier than the photos, and delivery was fast. A smooth experience start to finish.' },
  ],
}

export const faqFor = (freeThreshold) => ({
  ar: [
    { q: 'التوصيل بياخد وقت قد إيه؟', a: `داخل القاهرة والجيزة من يوم ليومين عمل، وباقي المحافظات من يومين لأربعة. والتوصيل مجاني للطلبات من ${freeThreshold} ج فأكتر.` },
    { q: 'إيه طرق الدفع المتاحة؟', a: 'الدفع عند الاستلام متاح دلوقتي، والدفع بالبطاقة البنكية جاي قريبًا.' },
    { q: 'أقدر أبدّل قطعة في البوكس؟', a: 'أيوه — وانت بتركّب هديتك تقدر تحذف أي قطعة من البوكس المقترح، والسعر بيتحسب فورًا قبل ما تأكد الطلب.' },
    { q: 'ممكن أبعت الهدية من غير ما اسمي يظهر؟', a: 'أيوه، اكتب في رسالة الكارت اللي تحبه بس، وإحنا مش بنكتب اسم المُرسل على البوكس.' },
    { q: 'لو الهدية وصلت فيها مشكلة؟', a: 'كلمنا واتساب خلال 48 ساعة من الاستلام وهنبدّل القطعة التالفة أو نرجّع قيمتها.' },
  ],
  en: [
    { q: 'How long does delivery take?', a: `1–2 business days in Cairo and Giza, 2–4 days for other governorates. Delivery is free on orders of ${freeThreshold} EGP or more.` },
    { q: 'What payment methods are available?', a: 'Cash on delivery is available now; bank card payment is coming soon.' },
    { q: 'Can I swap an item in the box?', a: 'Yes — while building your gift you can remove any item from the suggested box, and the price updates instantly before you confirm.' },
    { q: 'Can I send a gift anonymously?', a: 'Yes. Write whatever you like in the card message — we never put the sender name on the box.' },
    { q: 'What if something arrives damaged?', a: 'Message us on WhatsApp within 48 hours of delivery and we will replace the damaged item or refund its value.' },
  ],
})

export const SECTION_TITLES = {
  ar: { testimonials: 'عملاؤنا بيقولوا إيه؟ 💬', faq: 'أسئلة شائعة ❓' },
  en: { testimonials: 'What our customers say 💬', faq: 'Frequently Asked Questions ❓' },
}


// صور بوكسات وصلت لعملائنا — صور تجريبية للعرض
export const GALLERY = {
  ar: [
    { image: '/images/g1.jpg', caption: 'بوكس عيد ميلاد — القاهرة' },
    { image: '/images/g2.jpg', caption: 'هدية خطوبة — الجيزة' },
    { image: '/images/g3.jpg', caption: 'بوكس عيد الأم — الإسكندرية' },
    { image: '/images/g4.jpg', caption: 'بوكس تخرج — المنصورة' },
    { image: '/images/g5.jpg', caption: 'هدية عيد الحب — القاهرة' },
    { image: '/images/g6.jpg', caption: 'بوكس مولود جديد — طنطا' },
  ],
  en: [
    { image: '/images/g1.jpg', caption: 'Birthday Box — Cairo' },
    { image: '/images/g2.jpg', caption: 'Engagement Gift — Giza' },
    { image: '/images/g3.jpg', caption: "Mother's Day Box — Alexandria" },
    { image: '/images/g4.jpg', caption: 'Graduation Box — Mansoura' },
    { image: '/images/g5.jpg', caption: "Valentine's Gift — Cairo" },
    { image: '/images/g6.jpg', caption: 'New Baby Box — Tanta' },
  ],
}

export const GALLERY_TITLE = {
  ar: '📸 بوكسات وصلت لأصحابها',
  en: '📸 Boxes that reached their people',
}

