import { useEffect, useState } from 'react'
import { ShopContext } from './ShopContextObject'
import useLocalStorage from '../hooks/useLocalStorage'
import { load } from '../data/storage'
import { showDone } from '../data/done'
import { products as seedProducts } from '../data/products'
import { boxes as seedBoxes } from '../data/boxes'
import { coupons as seedCoupons } from '../data/coupons'

// البوكسات الجاهزة موجودة كمان كمنتجات في المتجر بنفس الاسم والسعر —
// أي تعديل على واحدة من الداشبورد لازم يسمع في التانية فورًا
const BOX_PRODUCT_IDS = { 1: 1, 2: 2, 3: 3, 4: 32, 5: 33, 6: 34 }


// حالة المتجر: المنتجات والبوكسات والكوبونات وإعدادات الموقع —
// تعديلات الداشبورد هنا وتسمع عند العميل فورًا
export function ShopProvider({ children }) {
  // كتالوج المنتجات — الأدمن يقدر يضيف ويعدّل ويمسح من لوحة التحكم
  // meta بيحفظ: أول id فاضي (عشان منتج جديد ما يورثش مفضلة/تقييمات منتج اتمسح)،
  // والمنتجات الأصلية اللي الأدمن مسحها، ورقم نسخة الكتالوج الأصلي —
  // لو زوّدنا منتجات أصلية في الكود بعدين وبقّينا الرقم ده، الجديد يوصل
  // للمتصفحات القديمة من غير ما يرجّع اللي الأدمن مسحه أو يضيّع تعديلاته.
  const CATALOG_SEED_VERSION = 1
  const [catalogMeta, setCatalogMeta] = useState(() => {
    const meta = load('hadiya-products-meta', null)
    const stored = load('hadiya-products', null)
    const base = Array.isArray(stored) ? stored : seedProducts
    return {
      nextId: Math.max(meta?.nextId || 0, Math.max(0, ...base.map((p) => p.id)) + 1),
      // أول مرة بعد التعديل ده: أي منتج أصلي مش موجود في النسخة المحفوظة
      // يبقى الأدمن مسحه قبل ما يبقى فيه سجل للمسح — ما نرجّعهوش
      deletedSeedIds: Array.isArray(meta?.deletedSeedIds)
        ? meta.deletedSeedIds
        : Array.isArray(stored)
          ? seedProducts.filter((p) => !base.some((b) => b.id === p.id)).map((p) => p.id)
          : [],
      seedVersion: meta?.seedVersion || 0,
    }
  })
  const [catalog, setCatalog] = useState(() => {
    const stored = load('hadiya-products', null)
    const base = Array.isArray(stored) ? stored : seedProducts
    const merged = catalogMeta.seedVersion >= CATALOG_SEED_VERSION
      ? base
      : [...base, ...seedProducts.filter((p) => !new Set([...base.map((x) => x.id), ...catalogMeta.deletedSeedIds]).has(p.id))]
    // لو البوكس اتعدّل قبل ما المزامنة دي تتعمل، المتجر يتصلّح لوحده أول ما الموقع يفتح
    const storedBoxes = load('hadiya-boxes', null)
    const boxList = Array.isArray(storedBoxes) ? storedBoxes : seedBoxes
    return merged.map((p) => {
      const box = boxList.find((b) => BOX_PRODUCT_IDS[b.id] === p.id)
      return box && (p.name !== box.name || p.price !== Number(box.total))
        ? { ...p, name: box.name, price: Number(box.total) }
        : p
    })
  })
  useEffect(() => { localStorage.setItem('hadiya-products', JSON.stringify(catalog)) }, [catalog])
  useEffect(() => {
    localStorage.setItem('hadiya-products-meta', JSON.stringify({ ...catalogMeta, seedVersion: CATALOG_SEED_VERSION }))
  }, [catalogMeta])
  // البوكسات الجاهزة — قابلة للتعديل من الداشبورد
  const [boxes, setBoxes] = useLocalStorage('hadiya-boxes', seedBoxes)
  const saveBox = (box) => {
    showDone()
    setBoxes((prev) => prev.map((b) => (b.id === box.id ? { ...b, ...box } : b)))
    // نفس البوكس معروض كمنتج في المتجر — الاسم والسعر يتحدثوا هناك كمان
    const productId = BOX_PRODUCT_IDS[box.id]
    if (productId) {
      setCatalog((prev) => prev.map((p) => (p.id === productId
        ? { ...p, ...(box.name ? { name: box.name } : {}), ...(box.total != null ? { price: Number(box.total) } : {}) }
        : p)))
    }
  }

  const saveProduct = (product) => {
    showDone()
    if (product.id) {
      setCatalog((prev) => prev.map((p) => (p.id === product.id ? { ...p, ...product } : p)))
      // لو المنتج ده بوكس جاهز، تعديله يسمع في تبويب البوكسات والرئيسية وبنّاء الهدية
      const boxId = Object.keys(BOX_PRODUCT_IDS).find((id) => BOX_PRODUCT_IDS[id] === product.id)
      if (boxId) {
        setBoxes((prev) => prev.map((b) => (b.id === Number(boxId)
          ? { ...b, ...(product.name ? { name: product.name } : {}), ...(product.price != null ? { total: Number(product.price) } : {}) }
          : b)))
      }
    } else {
      setCatalog((prev) => [...prev, { ...product, id: catalogMeta.nextId }])
      setCatalogMeta((prev) => ({ ...prev, nextId: prev.nextId + 1 }))
    }
  }
  const deleteProduct = (id) => {
    showDone()
    setCatalog((prev) => prev.filter((p) => p.id !== id))
    if (seedProducts.some((p) => p.id === id)) {
      setCatalogMeta((prev) => ({ ...prev, deletedSeedIds: [...new Set([...prev.deletedSeedIds, id])] }))
    }
  }
  const resetCatalog = () => {
    showDone()
    // البوكسات المعدّلة تفضل زي ما هي — منتجاتها في المتجر ترجع بنفس اسمها وسعرها الحالي
    setCatalog(seedProducts.map((p) => {
      const box = boxes.find((b) => BOX_PRODUCT_IDS[b.id] === p.id)
      return box ? { ...p, name: box.name, price: Number(box.total) } : p
    }))
    setCatalogMeta((prev) => ({
      ...prev,
      deletedSeedIds: [],
      nextId: Math.max(prev.nextId, Math.max(0, ...seedProducts.map((p) => p.id)) + 1),
    }))
  }

  // إعدادات الموقع — الأدمن يعدّلها من الداشبورد وتسمع عند العميل فورًا
  const [storedSettings, setSettings] = useLocalStorage('hadiya-settings', {})
  const settings = { deliveryFee: 60, freeThreshold: 1000, dealDiscount: 25, promoAr: '', promoEn: '', ...storedSettings }
  // أكواد الخصم — قابلة للإضافة والحذف من الداشبورد
  const [couponsList, setCouponsList] = useLocalStorage('hadiya-coupons', Object.values(seedCoupons))
  const saveCoupon = (coupon) => { showDone(); setCouponsList((prev) => [...prev.filter((c) => c.code !== coupon.code), coupon]) }
  const deleteCoupon = (code) => { showDone(); setCouponsList((prev) => prev.filter((c) => c.code !== code)) }

  const saveSettings = (next) => { showDone(); setSettings(next) }

  const value = {
    catalog, boxes, settings, saveSettings, couponsList,
    saveProduct, deleteProduct, resetCatalog, saveBox, saveCoupon, deleteCoupon,
  }
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

