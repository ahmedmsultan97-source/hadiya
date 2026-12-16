import { createContext } from 'react'

// كائن سياق Cart — منفصل عشان ملف الـ Provider يصدّر component بس
export const CartContext = createContext(null)
