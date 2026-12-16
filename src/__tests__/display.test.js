import { describe, expect, it } from 'vitest'
import { CITY_EN, deliveryText, displayValue, formatStoredDate } from '../data/displayValues'
import { averageRating, starsText } from '../data/reviews'
import { passwordStrength } from '../data/auth'

describe('عرض القيم باللغتين', () => {
  it('اسم المدينة بالإنجليزي في وضع الإنجليزي وبس', () => {
    expect(displayValue(CITY_EN, 'القاهرة', 'en')).toBe('Cairo')
    expect(displayValue(CITY_EN, 'القاهرة', 'ar')).toBe('القاهرة')
    expect(displayValue(CITY_EN, 'مدينة مش معروفة', 'en')).toBe('مدينة مش معروفة')
  })

  it('التاريخ المحفوظ يتعرض صح باللغتين', () => {
    expect(formatStoredDate('2026-12-16', 'ar')).toContain('٢٠٢٦')
    expect(formatStoredDate('2026-12-16', 'en')).toContain('2026')
  })

  it('نص التوصيل بيظهر لما فيه تاريخ توصيل', () => {
    const order = { deliveryDate: '2026-12-20', deliverySlot: 'صباحًا (10ص – 2م)' }
    expect(deliveryText(order, 'ar')).toContain('ديسمبر')
    expect(deliveryText({}, 'ar')).toBe('')
  })
})

describe('التقييمات', () => {
  it('متوسط التقييم', () => {
    expect(averageRating([{ rating: 5 }, { rating: 3 }])).toBe(4)
    expect(averageRating([])).toBe(0)
  })

  it('نجوم التقييم', () => {
    expect(starsText(5)).toBe('⭐⭐⭐⭐⭐')
    expect(starsText(3)).toContain('☆')
  })
})

describe('قوة كلمة المرور', () => {
  it('القصيرة ضعيفة والطويلة المتنوعة قوية', () => {
    expect(passwordStrength('123')).toBeLessThan(passwordStrength('Hadiya2026!Gift'))
  })
})
