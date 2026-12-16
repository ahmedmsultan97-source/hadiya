// خريطة صفحات هديّة: كل صفحة ليها route حقيقي في اللينك وصلاحية دخول
// access: 'public' للزائر والمسجل — 'auth' لازم حساب — 'admin' للأدمن بس
export const ROUTES = {
  home: { path: '/', access: 'public' },
  builder: { path: '/builder', access: 'public' },
  shop: { path: '/shop', access: 'public' },
  // المنتج برقمه في اللينك (/product/5) عشان الريفريش والمشاركة يفتحوا نفس المنتج
  product: { path: '/product', pattern: '/product/:id', access: 'public' },
  wishlist: { path: '/wishlist', access: 'public' },
  cart: { path: '/cart', access: 'public' },
  about: { path: '/about', access: 'public' },
  corporate: { path: '/corporate', access: 'public' },
  occasions: { path: '/occasions', access: 'public' },
  group: { path: '/group-gift', access: 'public' },
  shared: { path: '/shared-box', access: 'public' },
  msg: { path: '/card-message', access: 'public' },
  login: { path: '/login', access: 'public' },
  checkout: { path: '/checkout', access: 'auth' },
  account: { path: '/account', access: 'auth' },
  voucher: { path: '/voucher', access: 'auth' },
  wheel: { path: '/wheel', access: 'auth' },
  feedback: { path: '/feedback', access: 'auth' },
  track: { path: '/track-order', access: 'auth' },
  admin: { path: '/admin', access: 'admin' },
  notfound: { path: '*', access: 'public' },
}

export const pageFromPath = (pathname) => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  if (clean.startsWith('/product/')) return 'product'
  return Object.keys(ROUTES).find((page) => ROUTES[page].path === clean) || 'notfound'
}

export const canAccess = (page, user) => {
  const route = ROUTES[page]
  if (!route) return false
  if (route.access === 'public') return true
  if (route.access === 'auth') return Boolean(user)
  if (route.access === 'admin') return user?.role === 'admin'
  return false
}
