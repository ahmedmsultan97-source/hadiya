import { useCallback, useEffect, useMemo } from 'react'
import { UiContext } from './UiContextObject'
import useLocalStorage from '../hooks/useLocalStorage'
import { ui } from '../i18n'


// حالة الواجهة: اللغة والمظهر ونصوص الترجمة
export function UiProvider({ children }) {
  const [lang, setLang] = useLocalStorage('hadiya-lang', 'ar')
  const [theme, setTheme] = useLocalStorage('hadiya-theme', 'light')
  const t = ui[lang]

  // الوضع الليلي: كلاس dark على الصفحة كلها + حفظ الاختيار
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.dataset.theme = theme === 'dark' ? 'hadiya-dark' : 'hadiya'
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
  }, [lang, t.dir])

  const toggleLang = useCallback(() => setLang((l) => (l === 'ar' ? 'en' : 'ar')), [setLang])
  const toggleTheme = useCallback(() => setTheme((th) => (th === 'dark' ? 'light' : 'dark')), [setTheme])

  const value = useMemo(
    () => ({ lang, setLang, theme, setTheme, t, toggleLang, toggleTheme }),
    [lang, setLang, theme, setTheme, t, toggleLang, toggleTheme],
  )
  return <UiContext.Provider value={value}>{children}</UiContext.Provider>
}

