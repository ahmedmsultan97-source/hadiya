import { useState } from 'react'
import { useOrders } from '../context/useOrders'
import { useAuth } from '../context/useAuth'
import { useUi } from '../context/useUi'

// صفحة الشكاوى والمقترحات — اللي يتكتب هنا بيتسجل ويظهر للأدمن في الداشبورد
import { LABELS } from './feedback/labels'

export default function Feedback() {
  const { lang } = useUi()
  const { currentUser } = useAuth()
  const userName = currentUser?.name || ''
  const { addFeedback: onSubmit } = useOrders()
  const L = LABELS[lang]
  const [type, setType] = useState('شكوى')
  const [name, setName] = useState(userName)
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!subject.trim() || !message.trim()) {
      setError(L.err)
      setSent(false)
      return
    }
    setError('')
    onSubmit({
      id: Date.now(),
      type,
      name: name.trim() || userName,
      phone: phone.trim(),
      subject: subject.trim(),
      message: message.trim(),
      date: new Date().toISOString().slice(0, 10),
    })
    setSubject('')
    setMessage('')
    setSent(true)
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{L.title}</h1>
      <p className="mt-3 text-center text-muted">{L.sub}</p>

      <form onSubmit={submit} className="mt-10 space-y-4 card bg-base-100 p-6 shadow-md md:p-8">
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'شكوى', label: L.complaint },
            { value: 'اقتراح', label: L.suggestion },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setType(option.value)}
              className={`rounded-full px-6 py-2.5 font-bold ring-1 transition ${
                type === option.value
                  ? 'bg-rose-dark text-white ring-rose-dark'
                  : 'bg-white/80 text-ink ring-beige-dark hover:text-rose-dark'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <input aria-label="name" name="name"
          value={name}
          onFocus={(e) => e.target.select()}
          onChange={(e) => setName(e.target.value)}
          placeholder={L.namePh}
          className="input input-bordered w-full rounded-2xl"
        />
        <input aria-label="phone" name="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder={L.phonePh}
          className="input input-bordered w-full rounded-2xl"
        />
        <input aria-label="subject" name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={L.subjectPh}
          className="input input-bordered w-full rounded-2xl"
        />
        <textarea aria-label="message" name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={L.messagePh}
          rows={5}
          className="textarea textarea-bordered w-full rounded-2xl text-base"
        />
        {error && <div className="alert alert-error font-bold">{error}</div>}
        {sent && !subject && !message && <div className="alert alert-success font-bold">{L.done}</div>}
        <button type="submit" className="btn btn-primary btn-lg w-full rounded-full">
          {L.send}
        </button>
      </form>
    </main>
  )
}
