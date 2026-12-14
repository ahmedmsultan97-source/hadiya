import { useRef, useState } from 'react'

// معاينة بوكس ثلاثية الأبعاد — اسحب بالماوس أو صباعك ولفّه
export default function BoxPreview3D({ lang }) {
  const [rot, setRot] = useState({ x: -18, y: 32 })
  const [auto, setAuto] = useState(true)
  const drag = useRef(null)

  const onDown = (e) => {
    setAuto(false)
    drag.current = { x: e.clientX, y: e.clientY, rot }
  }
  const onMove = (e) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    const dy = e.clientY - drag.current.y
    setRot({ x: Math.max(-60, Math.min(60, drag.current.rot.x - dy * 0.4)), y: drag.current.rot.y + dx * 0.5 })
  }
  const onUp = () => { drag.current = null }

  const face = 'absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-white/40 text-white backface-hidden'
  const size = 190
  const half = size / 2
  const faces = [
    { transform: `rotateY(0deg) translateZ(${half}px)`, bg: 'linear-gradient(135deg,#C96F7F,#8E4A5B)', content: <><span className="text-6xl">🎁</span><span className="mt-2 text-2xl font-black">{lang === 'ar' ? 'هديّة' : 'Hadiya'}</span></> },
    { transform: `rotateY(90deg) translateZ(${half}px)`, bg: 'linear-gradient(135deg,#D98A9E,#C96F7F)', content: <span className="text-6xl">🌸</span> },
    { transform: `rotateY(180deg) translateZ(${half}px)`, bg: 'linear-gradient(135deg,#8E4A5B,#C96F7F)', content: <><span className="text-6xl">💌</span><span className="mt-2 font-bold">{lang === 'ar' ? 'كارت من القلب' : 'A card from the heart'}</span></> },
    { transform: `rotateY(-90deg) translateZ(${half}px)`, bg: 'linear-gradient(135deg,#C9A227,#A8861D)', content: <span className="text-6xl">✨</span> },
    { transform: `rotateX(90deg) translateZ(${half}px)`, bg: 'linear-gradient(135deg,#E2A0B1,#D98A9E)', content: <span className="text-6xl">🎀</span> },
    { transform: `rotateX(-90deg) translateZ(${half}px)`, bg: '#7A6A62', content: <span className="text-4xl">🎁</span> },
  ]

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 text-center">
      <h2 className="text-3xl font-extrabold">{lang === 'ar' ? 'شوف البوكس من كل ناحية 🎁' : 'See the box from every side 🎁'}</h2>
      <p className="mt-2 text-muted">{lang === 'ar' ? 'اسحب بالماوس أو صباعك ولفّ البوكس' : 'Drag with your mouse or finger to spin the box'}</p>
      <style>{`@keyframes hadiya-spin { from { transform: rotateX(-18deg) rotateY(0deg); } to { transform: rotateX(-18deg) rotateY(360deg); } } .backface-hidden { backface-visibility: hidden; }`}</style>
      <div
        className="mx-auto mt-12 cursor-grab touch-none select-none active:cursor-grabbing"
        style={{ width: size, height: size, perspective: 900 }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
      >
        <div
          className="relative h-full w-full"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
            animation: auto ? 'hadiya-spin 14s linear infinite' : 'none',
          }}
        >
          {faces.map((f, i) => (
            <div key={i} className={face} style={{ transform: f.transform, background: f.bg }}>
              {f.content}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setAuto((a) => !a)}
        className="mt-14 rounded-full bg-white px-6 py-2.5 font-black text-rose-dark ring-1 ring-beige-dark transition hover:ring-rose"
      >
        {auto ? (lang === 'ar' ? '⏸️ وقّف اللف' : '⏸️ Pause spin') : (lang === 'ar' ? '▶️ لفّ تلقائي' : '▶️ Auto spin')}
      </button>
    </section>
  )
}
