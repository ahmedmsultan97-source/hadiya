// نصوص وثوابت صفحة Wheel
export const PRIZES = [
  { id: 'off10', ar: 'خصم 10%', en: '10% off', code: 'HADIYA10', color: '#C96F7F' },
  { id: 'ship', ar: 'توصيل مجاني', en: 'Free delivery', code: 'FREESHIP', color: '#C9A227' },
  { id: 'off50', ar: 'خصم 50 ج', en: '50 EGP off', code: 'WELCOME50', color: '#D98A9E' },
  { id: 'off5', ar: 'خصم 5%', en: '5% off', code: 'WHEEL5', color: '#8E4A5B' },
  { id: 'points', ar: '100 نقطة ⭐', en: '100 points ⭐', points: 100, color: '#E2A0B1' },
  { id: 'try', ar: 'حظ أوفر 🍀', en: 'Better luck 🍀', color: '#7A6A62' },
]

export const LABELS = {
  ar: {
    title: '🎡 عجلة الحظ',
    sub: 'لفّ العجلة مرة كل يوم واكسب خصم أو توصيل مجاني أو نقاط ولاء!',
    spin: 'لفّ العجلة 🎡',
    spinning: 'بتلف… 🍀',
    won: (p) => `مبروك! كسبت: ${p} 🎉`,
    codeHint: (code) => `استخدم الكود ده في السلة: ${code}`,
    pointsHint: 'النقاط اتضافت لرصيدك في «حسابي» ⭐',
    tryAgain: 'حظ أوفر بكرة 🍀',
    already: 'لفّيت النهارده خلاص — ارجع بكرة للفة جديدة 🎡',
    yourPrize: (p) => `جايزة النهارده: ${p}`,
  },
  en: {
    title: '🎡 Wheel of Fortune',
    sub: 'Spin once a day and win a discount, free delivery, or loyalty points!',
    spin: 'Spin the wheel 🎡',
    spinning: 'Spinning… 🍀',
    won: (p) => `Congrats! You won: ${p} 🎉`,
    codeHint: (code) => `Use this code in your cart: ${code}`,
    pointsHint: 'Points added to your balance in My Account ⭐',
    tryAgain: 'Better luck tomorrow 🍀',
    already: 'You already spun today — come back tomorrow 🎡',
    yourPrize: (p) => `Today’s prize: ${p}`,
  },
}

