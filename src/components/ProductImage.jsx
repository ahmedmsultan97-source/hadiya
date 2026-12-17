import { useState } from 'react'

// صورة المنتج الحقيقية — لو الصورة ما اتحملتش لأي سبب نرجع للإيموجي
export default function ProductImage({ src, emoji, alt = '', className = '' }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center bg-beige text-6xl ${className}`} aria-label={alt}>
        {emoji}
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      width={800}
      height={600}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  )
}
