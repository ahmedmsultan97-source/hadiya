// قراءة آمنة من localStorage — لو مفيش بيانات أو البيانات بايظة نرجع الافتراضي
export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
