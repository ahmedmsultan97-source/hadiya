import { describe, expect, it } from 'vitest'
import { canAccess, pageFromPath } from '../routes/routes'

const guest = null
const user = { email: 'a@b.com', role: 'user' }
const admin = { email: 'admin@hadiya.com', role: 'admin' }

describe('حراس الصفحات', () => {
  it('الزائر يتصفح ويضيف للسلة من غير حساب', () => {
    for (const page of ['home', 'shop', 'product', 'builder', 'cart', 'wishlist']) {
      expect(canAccess(page, guest)).toBe(true)
    }
  })

  it('إتمام الشراء والحساب محتاجين تسجيل دخول', () => {
    for (const page of ['checkout', 'account', 'voucher', 'wheel', 'feedback', 'track']) {
      expect(canAccess(page, guest)).toBe(false)
      expect(canAccess(page, user)).toBe(true)
    }
  })

  it('الداشبورد للأدمن بس', () => {
    expect(canAccess('admin', guest)).toBe(false)
    expect(canAccess('admin', user)).toBe(false)
    expect(canAccess('admin', admin)).toBe(true)
  })

  it('صفحة مش معروفة ممنوعة', () => {
    expect(canAccess('nope', admin)).toBe(false)
  })
})

describe('الصفحة من اللينك', () => {
  it('يتعرف على الصفحات الأساسية', () => {
    expect(pageFromPath('/')).toBe('home')
    expect(pageFromPath('/shop')).toBe('shop')
    expect(pageFromPath('/checkout')).toBe('checkout')
    expect(pageFromPath('/admin')).toBe('admin')
  })

  it('المنتج برقمه في اللينك', () => {
    expect(pageFromPath('/product/5')).toBe('product')
    expect(pageFromPath('/product/999')).toBe('product')
  })

  it('بيتجاهل الشرطة الزيادة في الآخر', () => {
    expect(pageFromPath('/shop/')).toBe('shop')
  })

  it('لينك غلط يروح لصفحة 404', () => {
    expect(pageFromPath('/xyz')).toBe('notfound')
  })
})
