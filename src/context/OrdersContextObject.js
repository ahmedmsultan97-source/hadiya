import { createContext } from 'react'

// كائن سياق Orders — منفصل عشان ملف الـ Provider يصدّر component بس
export const OrdersContext = createContext(null)
