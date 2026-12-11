// لوجو «هديّة» — بوكس هدية مرسوم SVG بألوان الموقع (وردي وذهبي)
export default function Logo({ className = "h-9 w-9" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Hadiya logo"
    >
      {/* فيونكة */}
      <path d="M32 18c-6-9-16-10-17-4-1 5 6 8 17 4Z" fill="#D98A9E" />
      <path d="M32 18c6-9 16-10 17-4 1 5-6 8-17 4Z" fill="#C96F7F" />
      {/* غطا البوكس */}
      <rect x="8" y="20" width="48" height="9" rx="3" fill="#C9A227" />
      {/* جسم البوكس */}
      <rect x="12" y="29" width="40" height="27" rx="4" fill="#C96F7F" />
      {/* شريط الهدية */}
      <rect x="28.5" y="20" width="7" height="36" fill="#F7F0E6" />
      {/* قلب صغير */}
      <path
        d="M32 47.5c-4.2-3-6-5-6-7.2 0-1.8 1.4-3 3-3 1.2 0 2.3.7 3 1.8.7-1.1 1.8-1.8 3-1.8 1.6 0 3 1.2 3 3 0 2.2-1.8 4.2-6 7.2Z"
        fill="#C9A227"
      />
    </svg>
  );
}
