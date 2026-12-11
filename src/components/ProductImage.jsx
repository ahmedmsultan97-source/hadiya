import { useState } from "react";

// صورة المنتج الحقيقية — لو الصورة ما اتحملتش لأي سبب نرجع للإيموجي
export default function ProductImage({ src, emoji, alt = "", className = "" }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-beige text-6xl ${className}`}
        aria-label={alt}
      >
        {emoji}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
