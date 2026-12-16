import { createContext } from 'react'

// كائن سياق Auth — منفصل عشان ملف الـ Provider يصدّر component بس
export const AuthContext = createContext(null)
