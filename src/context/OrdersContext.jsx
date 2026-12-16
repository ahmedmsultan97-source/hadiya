import { useState } from 'react'
import { OrdersContext } from './OrdersContextObject'
import useLocalStorage from '../hooks/useLocalStorage'
import { showDone } from '../data/done'
import { seedReviews } from '../data/reviews'
import { daysUntil } from '../pages/account/labels'
import { useAuth } from './useAuth'
import { useCart } from './useCart'
import { groupGiftFromHash } from '../data/groupGift'


// حالة الطلبات والتقييمات والتذكيرات والشكاوى والهدية الجماعية وطلبات الشركات
export function OrdersProvider({ children }) {
  const [sharedGroupGift] = useState(() => groupGiftFromHash())
  // رقم طلب جاي من «حسابي» أو من تأكيد الطلب — صفحة التتبع تعرضه على طول
  const [trackPrefill, setTrackPrefill] = useState(null)
  const { currentUser, isAdmin } = useAuth()
  const { settleOrder } = useCart()
  const [orders, setOrders] = useLocalStorage('hadiya-orders', [])
  // طلبات هدايا الشركات — بتظهر للأدمن في لوحة التحكم
  const [corpRequests, setCorpRequests] = useLocalStorage('hadiya-corporate', [])
  // الشكاوى والمقترحات — بتتسجل وتظهر للأدمن في الداشبورد
  const [feedbackList, setFeedbackList] = useLocalStorage('hadiya-feedback', [])
  const addFeedback = (item) => { showDone(); setFeedbackList((prev) => [{ ...item, userEmail: currentUser?.email || '' }, ...prev]) }
  const deleteFeedback = (id) => { showDone(); setFeedbackList((prev) => prev.filter((f) => f.id !== id)) }
  const [groupGifts, setGroupGifts] = useLocalStorage('hadiya-group-gifts', [])
  const createGroupGift = (gift) => { showDone(); setGroupGifts((prev) => [gift, ...prev]) }
  const contributeGroupGift = (id, contribution) => setGroupGifts((prev) => {
    const exists = prev.some((g) => g.id === id)
    if (!exists && sharedGroupGift && sharedGroupGift.id === id) {
      return [{ ...sharedGroupGift, contributions: [...sharedGroupGift.contributions, contribution] }, ...prev]
    }
    return prev.map((g) => (g.id === id ? { ...g, contributions: [...g.contributions, contribution] } : g))
  })

  const addCorpRequest = (req) => { showDone(); setCorpRequests((prev) => [{ ...req, userEmail: currentUser?.email || '' }, ...prev]) }

  const [reviews, setReviews] = useLocalStorage('hadiya-reviews', seedReviews)

  // تذكير بالمناسبات — كل مستخدم يشوف مناسباته هو بس
  const [reminders, setReminders] = useLocalStorage('hadiya-reminders', [])
  const myReminders = currentUser ? reminders.filter((r) => r.userEmail === currentUser.email) : []
  const upcomingReminder = myReminders
    .map((r) => ({ ...r, days: daysUntil(r.date) }))
    .filter((r) => r.days <= 7)
    .sort((a, b) => a.days - b.days)[0]
  const addReminder = (reminder) =>
    setReminders((prev) => [...prev, { ...reminder, userEmail: currentUser?.email || '' }])
  const deleteReminder = (id) => setReminders((prev) => prev.filter((r) => r.id !== id))

  // حفظ تلقائي في localStorage مع كل تغيير — البيانات ما تضيعش مع الريلود

  const updateOrderStatus = (number, status) => {
    // كل تغيير حالة بيتسجل بتوقيته عشان صفحة تتبع الطلب تعرضه
    setOrders((prev) =>
      prev.map((o) =>
        o.number === number && o.status !== status
          ? { ...o, status, statusHistory: [...(o.statusHistory || []), { status, at: new Date().toISOString() }] }
          : o,
      ),
    )
  }

  const addReview = (productId, review) => {
    if (!currentUser) return
    // تقييم واحد لكل عميل لكل منتج — التقييم الجديد بيستبدل القديم بتاعه
    setReviews((prev) => ({
      ...prev,
      [productId]: [{ ...review, userEmail: currentUser?.email || '' }, ...(prev[productId] || []).filter((r) => r.userEmail !== currentUser?.email)],
    }))
  }
  const deleteReview = (productId, index) => {
    showDone()
    setReviews((prev) => ({ ...prev, [productId]: (prev[productId] || []).filter((_, i) => i !== index) }))
  }

  const placeOrder = (order) => {
    setOrders((prev) => [
      {
        ...order,
        userEmail: currentUser?.email || '',
        statusHistory: [{ status: order.status, at: new Date().toISOString() }],
      },
      ...prev,
    ])
    settleOrder(order)
  }

  // اليوزر العادي يشوف طلباته بس — الأدمن يشوف الكل
  const visibleOrders = isAdmin ? orders : orders.filter((o) => o.userEmail === currentUser?.email)

  const value = {
    orders, visibleOrders, placeOrder, updateOrderStatus,
    reviews, addReview, deleteReview,
    myReminders, upcomingReminder, addReminder, deleteReminder,
    corpRequests, addCorpRequest, feedbackList, addFeedback, deleteFeedback,
    groupGifts, createGroupGift, contributeGroupGift, trackPrefill, setTrackPrefill,
  }
  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
}

