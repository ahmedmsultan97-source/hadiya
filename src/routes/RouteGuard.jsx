import { useEffect } from 'react'
import { canAccess } from './routes'
import { useAuth } from '../context/useAuth'
import { useRouter } from '../context/useRouter'

// حارس كل route: لو المستخدم مالوش صلاحية للصفحة يحوّله لصفحة الدخول
// ويرجّعه لنفس الصفحة بعد ما يسجل دخول
export default function RouteGuard({ page, children }) {
  const { currentUser } = useAuth()
  const { requireLogin, navigate } = useRouter()
  const allowed = canAccess(page, currentUser)

  useEffect(() => {
    if (allowed) return
    if (!currentUser) requireLogin(page)
    else navigate('home')
  }, [allowed, currentUser, page, requireLogin, navigate])

  if (!allowed) return null
  return children
}
