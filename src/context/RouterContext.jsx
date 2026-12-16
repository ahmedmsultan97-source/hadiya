import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { RouterContext } from './RouterContextObject'
import { useLocation, useNavigate } from 'react-router-dom'
import { canAccess, pageFromPath, ROUTES } from '../routes/routes'
import { useAuth } from './useAuth'


function pendingReducer(state, action) {
  switch (action.type) {
    case 'REQUIRE_LOGIN':
      return { pendingPage: action.next }
    case 'CLEAR_PENDING':
      return { pendingPage: null }
    default:
      return state
  }
}

// التنقل الحقيقي بـ react-router: كل صفحة ليها لينك، والحراس بيمنعوا
// اللي مالوش صلاحية ويحوّلوه لصفحة الدخول ويرجّعوه بعد ما يدخل
export function RouterProvider({ children }) {
  const { currentUser, isAdmin } = useAuth()
  const location = useLocation()
  const rrNavigate = useNavigate()
  const [{ pendingPage }, dispatch] = useReducer(pendingReducer, { pendingPage: null })
  const page = pageFromPath(location.pathname)
  // الأدمن لما يختار الرئيسية بنفسه دي معاينة، غير كده يرجع للداشبورد
  const [adminPreview, setAdminPreview] = useState(false)

  // لينكات المشاركة القديمة (#box / #msg / #group) تفتح صفحتها على طول
  useEffect(() => {
    if (location.pathname !== '/') return
    const hash = window.location.hash
    if (hash.startsWith('#msg=')) rrNavigate(`/card-message${hash}`, { replace: true })
    else if (hash.startsWith('#box=')) rrNavigate(`/shared-box${hash}`, { replace: true })
    else if (hash.startsWith('#group=')) rrNavigate(`/group-gift${hash}`, { replace: true })
    // مرة واحدة عند الفتح
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  const requireLogin = useCallback((next) => {
    dispatch({ type: 'REQUIRE_LOGIN', next: next === 'admin' ? null : next })
    rrNavigate('/login')
  }, [rrNavigate])

  // التنقل مع حارس الصلاحية
  // param اختياري للصفحات اللي برقم، زي المنتج: navigate('product', 5) ← /product/5
  const navigate = useCallback((next, param) => {
    if (isAdmin) setAdminPreview(next === 'home')
    if (!ROUTES[next] || next === 'notfound') {
      rrNavigate('/not-found')
      return
    }
    if (!canAccess(next, currentUser)) {
      if (!currentUser) requireLogin(next)
      else rrNavigate('/')
      return
    }
    rrNavigate(param != null ? `${ROUTES[next].path}/${param}` : ROUTES[next].path)
  }, [currentUser, isAdmin, requireLogin, rrNavigate])

  // بعد نجاح الدخول أو إنشاء الحساب: الأدمن للداشبورد، واليوزر للصفحة اللي كان رايح لها
  const completeLogin = useCallback((user) => {
    const target = user?.role === 'admin' ? 'admin' : pendingPage && pendingPage !== 'admin' ? pendingPage : 'home'
    dispatch({ type: 'CLEAR_PENDING' })
    rrNavigate(ROUTES[target].path, { replace: true })
  }, [pendingPage, rrNavigate])

  const clearPending = useCallback(() => dispatch({ type: 'CLEAR_PENDING' }), [])

  const value = useMemo(
    () => ({ page, pendingPage, navigate, requireLogin, completeLogin, clearPending, adminPreview }),
    [page, pendingPage, navigate, requireLogin, completeLogin, clearPending, adminPreview],
  )
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

