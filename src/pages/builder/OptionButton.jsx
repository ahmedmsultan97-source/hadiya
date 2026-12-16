// زرار اختيار في بنّاء الهدايا
export default function OptionButton({ selected, onClick, children }) {
  return (
    <button
      type="button"
      data-no-done
      onClick={onClick}
      className={`rounded-full px-5 py-2.5 font-bold ring-1 transition ${
        selected
          ? 'bg-rose-dark text-white ring-rose-dark'
          : 'bg-white/80 text-ink ring-beige-dark hover:text-rose-dark'
      }`}
    >
      {children}
    </button>
  )
}

