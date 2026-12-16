import { describe, expect, it } from 'vitest'
import { decodeBox, encodeBox } from '../data/shareBox'
import { decodeMessage, encodeMessage } from '../data/cardMessage'
import { collectedAmount, decodeGroupGift, encodeGroupGift } from '../data/groupGift'

describe('روابط المشاركة', () => {
  it('البوكس يتشفر ويرجع زي ما هو', () => {
    const box = { name: 'بوكس عيد ميلاد', emoji: '🎂', items: [{ name: 'شوكولاتة', price: 150 }], wrapPrice: 100, cardText: 'كل سنة وانت طيب', total: 250 }
    expect(decodeBox(encodeBox(box))).toEqual(box)
  })

  it('رسالة الكارت ترجع زي ما هي بالعربي', () => {
    const text = 'مبروك يا أحلى أخت 💐'
    expect(decodeMessage(encodeMessage(text))).toBe(text)
  })

  it('الهدية الجماعية ترجع زي ما هي', () => {
    const gift = { id: 'g1', title: 'هدية ماما', target: 1000, contributions: [] }
    expect(decodeGroupGift(encodeGroupGift(gift))).toEqual(gift)
  })

  it('كود بايظ يرجع null من غير ما يوقع الصفحة', () => {
    expect(decodeBox('!!!')).toBeNull()
    expect(decodeMessage('!!!')).toBeNull()
    expect(decodeGroupGift('!!!')).toBeNull()
  })

  it('مجموع مساهمات الهدية الجماعية', () => {
    const gift = { contributions: [{ amount: 200 }, { amount: 350 }, { amount: 50 }] }
    expect(collectedAmount(gift)).toBe(600)
    expect(collectedAmount({ contributions: [] })).toBe(0)
    expect(collectedAmount({})).toBe(0)
  })
})
