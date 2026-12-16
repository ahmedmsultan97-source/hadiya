import { useState } from 'react'
import { useOrders } from '../context/useOrders'
import { useUi } from '../context/useUi'
import { adminLabels } from './admin/labels'
import OverviewTab from './admin/OverviewTab'
import OrdersTab from './admin/OrdersTab'
import ProductsTab from './admin/ProductsTab'
import CorpTab from './admin/CorpTab'
import BoxesTab from './admin/BoxesTab'
import CouponsTab from './admin/CouponsTab'
import SettingsTab from './admin/SettingsTab'
import ReviewsTab from './admin/ReviewsTab'
import FeedbackTab from './admin/FeedbackTab'

// لوحة التحكم: شريط تبويبات بس، وكل تبويب component لوحده في فولدر admin
export default function Admin() {
  const { lang } = useUi()
  const { L } = adminLabels(lang)
  const { orders, corpRequests, feedbackList } = useOrders()
  const [tab, setTab] = useState('overview')

  const tabs = [
    { id: 'overview', label: L.overview },
    { id: 'orders', label: `${L.orders}${orders.length ? ` (${orders.length})` : ''}` },
    { id: 'products', label: L.products },
    { id: 'corp', label: `${L.corp}${corpRequests.length ? ` (${corpRequests.length})` : ''}` },
    { id: 'boxes', label: L.boxesTab },
    { id: 'coupons', label: L.coupons },
    { id: 'settings', label: L.settings },
    { id: 'reviews', label: lang === 'ar' ? '⭐ التقييمات' : '⭐ Reviews' },
    { id: 'feedback', label: `${lang === 'ar' ? '💬 الشكاوى والمقترحات' : '💬 Feedback'}${feedbackList.length ? ` (${feedbackList.length})` : ''}` },
  ]

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      {/* شريط التبويبات العلوي — زي داشبورد Salesly */}
      <nav className="flex items-center gap-1 overflow-x-auto rounded-full bg-base-100 p-1.5 shadow-md sm:flex-wrap sm:justify-center">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`whitespace-nowrap rounded-full px-5 py-2 font-bold transition ${tab === item.id ? 'bg-rose-dark text-white shadow' : 'text-muted hover:bg-beige hover:text-ink'}`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {tab === 'overview' && <OverviewTab />}
      {tab === 'orders' && <OrdersTab />}
      {tab === 'products' && <ProductsTab />}
      {tab === 'corp' && <CorpTab />}
      {tab === 'boxes' && <BoxesTab />}
      {tab === 'coupons' && <CouponsTab />}
      {tab === 'settings' && <SettingsTab />}
      {tab === 'reviews' && <ReviewsTab />}
      {tab === 'feedback' && <FeedbackTab />}
    </main>
  )
}
