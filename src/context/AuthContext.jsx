import { useCallback, useEffect, useMemo, useReducer } from 'react'
import { AuthContext } from './AuthContextObject'
import { load } from '../data/storage'
import { makeSalt, hashPassword } from '../data/auth'

// حساب الأدمن الجاهز — بيتزرع أول مرة بس ومحدش يقدر يسجل نفسه أدمن
const ADMIN_USER = { name: 'المسؤول', email: 'admin@hadiya.com', password: 'admin123', role: 'admin' }


function initAuth() {
  const storedUsers = load('hadiya-users', [])
  const storedSession = load('hadiya-session', null)
  return {
    users: storedUsers.some((u) => u.role === 'admin') ? storedUsers : [ADMIN_USER, ...storedUsers],
    // جلسة قديمة (إيميل بس) أو منتهية = تسجيل خروج تلقائي بعد 7 أيام
    session: !storedSession || typeof storedSession !== 'object' || storedSession.expires < Date.now() ? null : storedSession,
  }
}

function authReducer(state, action) {
  switch (action.type) {
    case 'SET_USERS':
      return { ...state, users: typeof action.users === 'function' ? action.users(state.users) : action.users }
    case 'START_SESSION':
      return { ...state, session: { email: action.email, expires: Date.now() + 7 * 24 * 60 * 60 * 1000 } }
    case 'LOGOUT':
      return { ...state, session: null }
    default:
      return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, null, initAuth)
  const { users, session } = state

  useEffect(() => { localStorage.setItem('hadiya-users', JSON.stringify(users)) }, [users])
  useEffect(() => { localStorage.setItem('hadiya-session', JSON.stringify(session)) }, [session])

  const setUsers = useCallback((users) => dispatch({ type: 'SET_USERS', users }), [])
  const currentUser = useMemo(() => users.find((u) => u.email === session?.email) || null, [users, session])
  const isAdmin = currentUser?.role === 'admin'

  // بيرجع { error } أو { user } — والتنقل بعد الدخول مسؤولية الـ Router
  const login = useCallback(async (email, password) => {
    const u = users.find((x) => x.email === email.trim().toLowerCase())
    if (!u) return { error: 'wrong' }
    if (u.passwordHash) {
      if ((await hashPassword(password, u.salt)) !== u.passwordHash) return { error: 'wrong' }
    } else if (u.password === password) {
      // حساب قديم بكلمة مرور مكشوفة — نشفّرها ونمسح المكشوفة أول ما يدخل
      const salt = makeSalt()
      const passwordHash = await hashPassword(password, salt)
      setUsers((prev) => prev.map((x) => (x.email === u.email ? { name: x.name, email: x.email, role: x.role, salt, passwordHash } : x)))
    } else {
      return { error: 'wrong' }
    }
    dispatch({ type: 'START_SESSION', email: u.email })
    return { user: u }
  }, [users, setUsers])

  const register = useCallback(async (name, email, password) => {
    const e = email.trim().toLowerCase()
    if (users.some((x) => x.email === e)) return { error: 'exists' }
    const salt = makeSalt()
    const passwordHash = await hashPassword(password, salt)
    const user = { name: name.trim(), email: e, salt, passwordHash, role: 'user' }
    setUsers((prev) => [...prev, user])
    dispatch({ type: 'START_SESSION', email: e })
    return { user }
  }, [users, setUsers])

  const changePassword = useCallback(async (current, next) => {
    if (!currentUser) return 'wrong'
    if (currentUser.passwordHash) {
      if ((await hashPassword(current, currentUser.salt)) !== currentUser.passwordHash) return 'wrong'
    } else if (currentUser.password !== current) {
      return 'wrong'
    }
    const salt = makeSalt()
    const passwordHash = await hashPassword(next, salt)
    setUsers((prev) => prev.map((x) => (x.email === currentUser.email ? { name: x.name, email: x.email, role: x.role, salt, passwordHash } : x)))
    return null
  }, [currentUser, setUsers])

  const logout = useCallback(() => dispatch({ type: 'LOGOUT' }), [])

  const value = useMemo(
    () => ({ users, currentUser, isAdmin, login, register, logout, changePassword }),
    [users, currentUser, isAdmin, login, register, logout, changePassword],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

