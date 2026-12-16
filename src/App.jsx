import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { RouterProvider } from './context/RouterContext'
import { UiProvider } from './context/UiContext'
import { ShopProvider } from './context/ShopContext'
import { CartProvider } from './context/CartContext'
import { OrdersProvider } from './context/OrdersContext'
import AppShell from './app/AppShell'

// نقطة بداية التطبيق: مزوّدات الحالة بس، وكل مزوّد مسؤول عن حتة واحدة
// BrowserRouter ← الحسابات ← التنقل والحراس ← الواجهة ← المتجر ← السلة ← الطلبات ← هيكل الموقع
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <RouterProvider>
          <UiProvider>
            <ShopProvider>
              <CartProvider>
                <OrdersProvider>
                  <AppShell />
                </OrdersProvider>
              </CartProvider>
            </ShopProvider>
          </UiProvider>
        </RouterProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
