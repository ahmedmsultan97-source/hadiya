import { messageFromHash } from '../data/cardMessage'
import { useRouter } from '../context/useRouter'
import { useUi } from '../context/useUi'
import { Navigate } from 'react-router-dom'
import { useState } from 'react'
import Logo from '../components/Logo'

// الصفحة اللي بيفتحها الـ QR المطبوع على كارت الهدية
export default function CardMessage() {
  const { lang } = useUi()
  const { navigate } = useRouter()
  const onStartBuilder = () => navigate('builder')
  const [message] = useState(() => messageFromHash())
  if (!message) return <Navigate to="/" replace />
  return (
    <main className="mx-auto max-w-2xl px-4 py-16 text-center">
      <div className="flex justify-center">
        <Logo className="h-16 w-16" />
      </div>
      <p className="mt-4 text-lg font-bold text-muted">
        {lang === 'ar' ? 'وصلتك رسالة مع هديتك 💌' : 'A message arrived with your gift 💌'}
      </p>
      <div className="card mt-6 bg-base-100 p-8 shadow-md md:p-10">
        <p className="text-5xl">💌</p>
        <p className="mt-5 whitespace-pre-wrap text-2xl font-extrabold leading-relaxed">«{message}»</p>
      </div>
      <button type="button" onClick={onStartBuilder} className="btn btn-primary btn-lg mt-8 rounded-full">
        {lang === 'ar' ? 'ركّب هدية لحد بتحبه 🎁' : 'Build a gift for someone you love 🎁'}
      </button>
    </main>
  )
}
