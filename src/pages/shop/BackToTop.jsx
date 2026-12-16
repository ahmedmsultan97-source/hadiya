import { useUi } from '../../context/useUi'

// زرار الرجوع لأول الصفحة — ثابت تحت الشاشة ويظهر أول ما تنزل سكرول
export default function BackToTop({ show }) {
  const { lang } = useUi()
  return (
    <button
      type="button"
      data-no-done
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={lang === 'ar' ? 'ارجع لأول الصفحة' : 'Back to top'}
      className={`fixed bottom-24 end-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-rose-dark text-white shadow-lg transition-all duration-300 hover:bg-rose ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  )
}
