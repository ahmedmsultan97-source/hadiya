import { createContext } from 'react'

// كائن سياق Ui — منفصل عشان ملف الـ Provider يصدّر component بس
export const UiContext = createContext(null)
