import { useState } from 'react'
import { useCart } from '../context/useCart'
import { useRouter } from '../context/useRouter'
import { useAuth } from '../context/useAuth'
import { useUi } from '../context/useUi'
import Logo from '../components/Logo'
import { passwordStrength } from '../data/auth'

export default function Login() {
  const { t, lang, theme, toggleLang: onToggleLang, toggleTheme: onToggleTheme } = useUi()
  const { login, register } = useAuth()
  const { navigate, completeLogin, clearPending } = useRouter()
  const { mergeGuestData } = useCart()
  const onLogin = async (email, password) => {
    const { error, user } = await login(email, password)
    if (error) return error
    mergeGuestData(user.email)
    completeLogin(user)
    return null
  }
  const onRegister = async (name, email, password) => {
    const { error, user } = await register(name, email, password)
    if (error) return error
    mergeGuestData(user.email)
    completeLogin(user)
    return null
  }
  const onBack = () => { clearPending(); navigate('home') }
  const A = t.auth
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const strength = passwordStrength(password)
  const strengthLabel = lang === 'ar'
    ? ['ضعيفة — إضافة حروف وأرقام هتقوّيها', 'متوسطة', 'قوية 💪'][strength]
    : ['Weak — add letters & numbers', 'Medium', 'Strong 💪'][strength]

  const inputCls = 'input input-bordered w-full rounded-2xl text-base'

  const switchMode = (next) => {
    setMode(next)
    setError('')
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password || (mode === 'register' && !name.trim())) {
      setError(A.errFill)
      return
    }
    if (mode === 'register' && password.length < 6) {
      setError(lang === 'ar' ? 'كلمة المرور لازم تكون 6 حروف على الأقل 🔐' : 'Password must be at least 6 characters 🔐')
      return
    }
    if (mode === 'register' && password !== confirm) {
      setError(lang === 'ar' ? 'كلمتا المرور مش زي بعض، راجعهم ✍️' : 'Passwords do not match ✍️')
      return
    }
    setBusy(true)
    const err = mode === 'login' ? await onLogin(email, password) : await onRegister(name, email, password)
    setBusy(false)
    if (err) setError(err === 'exists' ? A.errExists : A.errWrong)
  }

  return (
    <div className="flex min-h-screen flex-col bg-beige font-cairo text-ink">
      <div className="flex items-center justify-between px-4 py-4">
        <button type="button" onClick={onBack} className="text-3xl font-black text-rose-dark" aria-label={lang === 'ar' ? 'الرجوع للمتجر' : 'Back to shop'}>
          <span className="flex items-center gap-2"><Logo className="h-10 w-10" />{lang === 'ar' ? 'هديّة' : 'Hadiya'}</span>
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="الوضع الليلي"
            className="rounded-full bg-white px-3.5 py-2 text-lg ring-1 ring-beige-dark transition hover:ring-rose"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button
            type="button"
            onClick={onToggleLang}
            className="rounded-full bg-white px-4 py-2 font-black text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige"
          >
            🌐 {t.nav.langBtn}
          </button>
        </div>
      </div>

      <main className="flex flex-1 flex-col items-center justify-center px-4 pb-16">
        <div className="card w-full max-w-md bg-base-100 p-7 shadow-md md:p-9">
          <h1 className="text-center text-3xl font-black text-ink">
            {mode === 'login' ? A.login : A.register}
          </h1>
          <p className="mt-2 text-center font-semibold text-muted">{A.subtitle}</p>

          <form onSubmit={submit} className="mt-7 grid gap-4">
            {mode === 'register' && (
              <div>
                <label className="mb-1.5 block font-bold">{A.name}</label>
                <input aria-label="name" name="name" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder={A.namePh} />
              </div>
            )}
            <div>
              <label className="mb-1.5 block font-bold">{A.email}</label>
              <input aria-label="email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} placeholder="name@email.com" dir="ltr" />
            </div>
            <div>
              <label className="mb-1.5 block font-bold">{A.password}</label>
              <input aria-label="password" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} placeholder="••••••••" dir="ltr" />
              {mode === 'register' && password && (
                <p className={`mt-1.5 text-sm font-bold ${strength === 2 ? 'text-green-600' : strength === 1 ? 'text-gold' : 'text-rose-dark'}`}>
                  {lang === 'ar' ? 'قوة كلمة المرور: ' : 'Password strength: '}{strengthLabel}
                </p>
              )}
            </div>
            {mode === 'register' && (
              <div>
                <label className="mb-1.5 block font-bold">{lang === 'ar' ? 'أكّد كلمة المرور' : 'Confirm password'}</label>
                <input aria-label="confirm" name="confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={inputCls} placeholder="••••••••" dir="ltr" />
              </div>
            )}

            {error && <div className="alert alert-error font-bold">{error}</div>}

            <button type="submit" disabled={busy} className="btn btn-primary btn-lg w-full rounded-full">
              {busy ? '…' : mode === 'login' ? A.loginBtn : A.registerBtn}
            </button>
          </form>

          <p className="mt-5 text-center font-semibold text-muted">
            {mode === 'login' ? A.noAccount : A.haveAccount}{' '}
            <button
              type="button"
              onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
              className="font-black text-rose-dark hover:underline"
            >
              {mode === 'login' ? A.createOne : A.loginHere}
            </button>
          </p>

        </div>
        {onBack && (
          <button type="button" onClick={onBack} className="mt-4 font-bold text-rose-dark hover:underline">
            {lang === 'ar' ? '← كمّل تصفح من غير حساب' : '← Continue browsing as a guest'}
          </button>
        )}
      </main>
    </div>
  )
}
