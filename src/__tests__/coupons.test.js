import { describe, expect, it } from 'vitest'
import { couponDiscount, couponError, findCoupon } from '../data/coupons'

describe('الكوبونات', () => {
  it('يلاقي الكوبون من غير حساسية لحروف كبيرة وصغيرة ومسافات', () => {
    expect(findCoupon(' hadiya10 ')?.code).toBe('HADIYA10')
    expect(findCoupon('مش موجود')).toBeNull()
    expect(findCoupon('')).toBeNull()
  })

  it('يحسب خصم النسبة مقربًا', () => {
    expect(couponDiscount(findCoupon('HADIYA10'), 610)).toBe(61)
    expect(couponDiscount(findCoupon('WHEEL5'), 333)).toBe(17)
  })

  it('الخصم الثابت بيشتغل بس فوق الحد الأدنى', () => {
    const welcome = findCoupon('WELCOME50')
    expect(couponDiscount(welcome, 499)).toBe(0)
    expect(couponDiscount(welcome, 500)).toBe(50)
  })

  it('التوصيل المجاني ما بيخصمش من الإجمالي', () => {
    expect(couponDiscount(findCoupon('FREESHIP'), 1000)).toBe(0)
    expect(couponDiscount(null, 1000)).toBe(0)
  })

  it('رسائل الخطأ بالعربي والإنجليزي', () => {
    expect(couponError(null, 100)).toContain('مش موجود')
    expect(couponError(null, 100, 'en')).toContain('does not exist')
    expect(couponError(findCoupon('WELCOME50'), 100)).toContain('500')
    expect(couponError(findCoupon('WELCOME50'), 600)).toBe('')
  })
})
