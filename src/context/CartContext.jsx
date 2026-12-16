import { useEffect } from 'react'
import { CartContext } from './CartContextObject'
import useLocalStorage from '../hooks/useLocalStorage'
import { showDone } from '../data/done'
import { useAuth } from './useAuth'
import { useShop } from './useShop'


// حالة السلة والمفضلة والكوبون وكروت الإهداء ونقاط الولاء وعجلة الحظ —
// السلة والمفضلة لكل حساب لوحده، والزائر ليه سلته اللي بتنتقل لحسابه بعد الدخول
export function CartProvider({ children }) {
  const { currentUser } = useAuth()
  const { couponsList } = useShop()
  // السلة والمفضلة لكل حساب لوحده — حساب تاني على نفس المتصفح ما يشوفش سلة غيره
  const [cartsMap, setCartsMap] = useLocalStorage('hadiya-carts', {})
  const [wishlistsMap, setWishlistsMap] = useLocalStorage('hadiya-wishlists', {})

  const [coupon, setCoupon] = useLocalStorage('hadiya-applied-coupon', null)

  // كروت الإهداء — بتتشري وتتخصم من السلة بالكود
  const [vouchers, setVouchers] = useLocalStorage('hadiya-vouchers', [])
  const [appliedVoucher, setAppliedVoucher] = useLocalStorage('hadiya-applied-voucher', null)
  const buyVoucher = (amount, to) => {
    showDone()
    const code = 'GIFT-' + Math.random().toString(36).slice(2, 8).toUpperCase()
    setVouchers((prev) => [{ code, amount, balance: amount, to, buyerEmail: currentUser?.email || '' }, ...prev])
  }
  const applyVoucher = (code) => {
    const v = vouchers.find((x) => x.code === code.trim().toUpperCase() && x.balance > 0)
    if (!v) return false
    setAppliedVoucher(v)
    return true
  }

  // كوبون العميل طبّقه وبعدين الأدمن حذفه أو عدّله — النسخة المحفوظة ما تفضلش شغالة
  useEffect(() => {
    if (coupon && !couponsList.some((c) => c.code === coupon.code && c.value === coupon.value && c.type === coupon.type)) setCoupon(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [couponsList])

  // نقاط الولاء — نقطة لكل 10 جنيه، وكل 100 نقطة = 50 جنيه خصم
  const [pointsMap, setPointsMap] = useLocalStorage('hadiya-points', {})
  const [usePoints, setUsePoints] = useLocalStorage('hadiya-use-points', false)
  // عجلة الحظ — لفة واحدة في اليوم لكل عميل
  const [wheelSpins, setWheelSpins] = useLocalStorage('hadiya-wheel', {})
  const spinWheel = (prize) => {
    setWheelSpins((prev) => ({ ...prev, [currentUser.email]: { date: new Date().toISOString().slice(0, 10), prize } }))
    if (prize.points) {
      setPointsMap((prev) => ({ ...prev, [currentUser.email]: (prev[currentUser.email] || 0) + prize.points }))
    }
  }

  // سلة ومفضلة الزائر تنتقل لحسابه أول ما يسجل دخول — ما يخسرش اللي اختاره
  const mergeGuestData = (email) => {
    setCartsMap((prev) => {
      const guest = prev.guest || []
      if (!guest.length) return prev
      const mine = [...(prev[email] || [])]
      guest.forEach((item) => {
        const found = mine.find((x) => x.key === item.key)
        if (found) found.qty += item.qty
        else mine.push(item)
      })
      return { ...prev, [email]: mine, guest: [] }
    })
    setWishlistsMap((prev) => {
      const guest = prev.guest || []
      if (!guest.length) return prev
      return { ...prev, [email]: [...new Set([...(prev[email] || []), ...guest])], guest: [] }
    })
  }

  const cartKey = currentUser?.email || 'guest'
  const cartItems = cartsMap[cartKey] || []
  const wishlist = wishlistsMap[cartKey] || []
  const setCartItems = (updater) => setCartsMap((prev) => ({ ...prev, [cartKey]: typeof updater === 'function' ? updater(prev[cartKey] || []) : updater }))
  const toggleWishlist = (product) => setWishlistsMap((prev) => {
    const mine = prev[cartKey] || []
    return { ...prev, [cartKey]: mine.includes(product.id) ? mine.filter((id) => id !== product.id) : [...mine, product.id] }
  })
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0)
  const myPoints = currentUser ? pointsMap[currentUser.email] || 0 : 0

  // entry: { key, name, emoji, price, qty } — لو نفس الـ key موجود نزود الكمية
  const addToCart = (entry) => {
    showDone()
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === entry.key)
      if (existing) {
        return prev.map((item) =>
          item.key === entry.key ? { ...item, qty: item.qty + entry.qty } : item,
        )
      }
      return [...prev, entry]
    })
  }

  const updateQty = (key, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    )
  }

  const removeItem = (key) => setCartItems((prev) => prev.filter((item) => item.key !== key))

  // تسوية الطلب: خصم النقاط وكارت الإهداء وتفريغ السلة والكوبون
  const settleOrder = (order) => {
    setPointsMap((prev) => ({
      ...prev,
      [currentUser.email]: Math.max(0, (prev[currentUser.email] || 0) - (order.pointsUsed || 0)) + Math.floor(order.total / 10),
    }))
    setUsePoints(false)
    if (appliedVoucher && order.voucherUsed > 0) {
      setVouchers((prev) => prev.map((v) => (v.code === appliedVoucher.code ? { ...v, balance: v.balance - order.voucherUsed } : v)))
      setAppliedVoucher(null)
    }
    setCartItems([])
    setCoupon(null)
  }

  const value = {
    cartItems, wishlist, cartCount, addToCart, updateQty, removeItem, toggleWishlist, mergeGuestData,
    coupon, setCoupon, vouchers, appliedVoucher, setAppliedVoucher, buyVoucher, applyVoucher,
    myPoints, usePoints, setUsePoints, wheelSpins, spinWheel, settleOrder,
  }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

