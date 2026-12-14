import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import { showDone } from "./data/done";
import PromoBar from "./components/PromoBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import GiftBuilder from "./pages/GiftBuilder";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Account from "./pages/Account";
import Wishlist from "./pages/Wishlist";
import { seedReviews } from "./data/reviews";
import { ui } from "./i18n";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import TrackOrder from "./pages/TrackOrder";
import About from "./pages/About";
import { daysUntil } from "./pages/Account";
import SharedBox from "./pages/SharedBox";
import { boxFromHash } from "./data/shareBox";
import WhatsAppButton from "./components/WhatsAppButton";
import CardMessage from "./pages/CardMessage";
import { messageFromHash } from "./data/cardMessage";
import Voucher from "./pages/Voucher";
import { products as seedProducts } from "./data/products";
import { makeSalt, hashPassword } from "./data/auth";
import Corporate from "./pages/Corporate";
import GroupGift from "./pages/GroupGift";
import Occasions from "./pages/Occasions";
import Wheel from "./pages/Wheel";
import Feedback from "./pages/Feedback";
import { groupGiftFromHash } from "./data/groupGift";
import { boxes as seedBoxes } from "./data/boxes";
import { coupons as seedCoupons } from "./data/coupons";

// حساب الأدمن الجاهز — بيتزرع أول مرة بس ومحدش يقدر يسجل نفسه أدمن
const ADMIN_USER = {
  name: "المسؤول",
  email: "admin@hadiya.com",
  password: "admin123",
  role: "admin",
};

// البوكسات الجاهزة موجودة كمان كمنتجات في المتجر بنفس الاسم والسعر —
// أي تعديل على واحدة من الداشبورد لازم يسمع في التانية فورًا
const BOX_PRODUCT_IDS = { 1: 1, 2: 2, 3: 3, 4: 32, 5: 33, 6: 34 };

// قراءة آمنة من localStorage — لو مفيش بيانات أو البيانات بايظة نرجع الافتراضي
function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [sharedBox] = useState(() => boxFromHash());
  const [cardMessage] = useState(() => messageFromHash());
  const [sharedGroupGift] = useState(() => groupGiftFromHash());
  const [page, setPage] = useState(() =>
    messageFromHash()
      ? "msg"
      : boxFromHash()
        ? "shared"
        : groupGiftFromHash()
          ? "group"
          : "home",
  );
  const [lang, setLang] = useState(() => load("hadiya-lang", "ar"));
  const t = ui[lang];
  const [theme, setTheme] = useState(() => load("hadiya-theme", "light"));

  // الوضع الليلي: كلاس dark على الصفحة كلها + حفظ الاختيار
  useEffect(() => {
    localStorage.setItem("hadiya-theme", JSON.stringify(theme));
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme =
      theme === "dark" ? "hadiya-dark" : "hadiya";
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("hadiya-lang", JSON.stringify(lang));
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orders, setOrders] = useState(() => load("hadiya-orders", []));
  // السلة والمفضلة لكل حساب لوحده — حساب تاني على نفس المتصفح ما يشوفش سلة غيره
  const [cartsMap, setCartsMap] = useState(() => load("hadiya-carts", {}));
  const [wishlistsMap, setWishlistsMap] = useState(() =>
    load("hadiya-wishlists", {}),
  );
  useEffect(() => {
    localStorage.setItem("hadiya-carts", JSON.stringify(cartsMap));
  }, [cartsMap]);
  useEffect(() => {
    localStorage.setItem("hadiya-wishlists", JSON.stringify(wishlistsMap));
  }, [wishlistsMap]);

  const [coupon, setCoupon] = useState(() =>
    load("hadiya-applied-coupon", null),
  );
  useEffect(() => {
    localStorage.setItem("hadiya-applied-coupon", JSON.stringify(coupon));
  }, [coupon]);

  // كروت الإهداء — بتتشري وتتخصم من السلة بالكود
  const [vouchers, setVouchers] = useState(() => load("hadiya-vouchers", []));
  useEffect(() => {
    localStorage.setItem("hadiya-vouchers", JSON.stringify(vouchers));
  }, [vouchers]);
  const [appliedVoucher, setAppliedVoucher] = useState(() =>
    load("hadiya-applied-voucher", null),
  );
  useEffect(() => {
    localStorage.setItem(
      "hadiya-applied-voucher",
      JSON.stringify(appliedVoucher),
    );
  }, [appliedVoucher]);
  const buyVoucher = (amount, to) => {
    showDone();
    const code = "GIFT-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    setVouchers((prev) => [
      {
        code,
        amount,
        balance: amount,
        to,
        buyerEmail: currentUser?.email || "",
      },
      ...prev,
    ]);
  };
  const applyVoucher = (code) => {
    const v = vouchers.find(
      (x) => x.code === code.trim().toUpperCase() && x.balance > 0,
    );
    if (!v) return false;
    setAppliedVoucher(v);
    return true;
  };

  // كتالوج المنتجات — الأدمن يقدر يضيف ويعدّل ويمسح من لوحة التحكم
  // meta بيحفظ: أول id فاضي (عشان منتج جديد ما يورثش مفضلة/تقييمات منتج اتمسح)،
  // والمنتجات الأصلية اللي الأدمن مسحها، ورقم نسخة الكتالوج الأصلي —
  // لو زوّدنا منتجات أصلية في الكود بعدين وبقّينا الرقم ده، الجديد يوصل
  // للمتصفحات القديمة من غير ما يرجّع اللي الأدمن مسحه أو يضيّع تعديلاته.
  const CATALOG_SEED_VERSION = 1;
  const [catalogMeta, setCatalogMeta] = useState(() => {
    const meta = load("hadiya-products-meta", null);
    const stored = load("hadiya-products", null);
    const base = Array.isArray(stored) ? stored : seedProducts;
    return {
      nextId: Math.max(
        meta?.nextId || 0,
        Math.max(0, ...base.map((p) => p.id)) + 1,
      ),
      // أول مرة بعد التعديل ده: أي منتج أصلي مش موجود في النسخة المحفوظة
      // يبقى الأدمن مسحه قبل ما يبقى فيه سجل للمسح — ما نرجّعهوش
      deletedSeedIds: Array.isArray(meta?.deletedSeedIds)
        ? meta.deletedSeedIds
        : Array.isArray(stored)
          ? seedProducts
              .filter((p) => !base.some((b) => b.id === p.id))
              .map((p) => p.id)
          : [],
      seedVersion: meta?.seedVersion || 0,
    };
  });
  const [catalog, setCatalog] = useState(() => {
    const stored = load("hadiya-products", null);
    const base = Array.isArray(stored) ? stored : seedProducts;
    if (catalogMeta.seedVersion >= CATALOG_SEED_VERSION) return base;
    const known = new Set([
      ...base.map((p) => p.id),
      ...catalogMeta.deletedSeedIds,
    ]);
    return [...base, ...seedProducts.filter((p) => !known.has(p.id))];
  });
  useEffect(() => {
    localStorage.setItem("hadiya-products", JSON.stringify(catalog));
  }, [catalog]);
  useEffect(() => {
    localStorage.setItem(
      "hadiya-products-meta",
      JSON.stringify({ ...catalogMeta, seedVersion: CATALOG_SEED_VERSION }),
    );
  }, [catalogMeta]);
  // البوكسات الجاهزة — قابلة للتعديل من الداشبورد
  const [boxes, setBoxes] = useState(() => load("hadiya-boxes", seedBoxes));
  useEffect(() => {
    localStorage.setItem("hadiya-boxes", JSON.stringify(boxes));
  }, [boxes]);
  const saveBox = (box) => {
    showDone();
    setBoxes((prev) =>
      prev.map((b) => (b.id === box.id ? { ...b, ...box } : b)),
    );
    // نفس البوكس معروض كمنتج في المتجر — الاسم والسعر يتحدثوا هناك كمان
    const productId = BOX_PRODUCT_IDS[box.id];
    if (productId) {
      setCatalog((prev) =>
        prev.map((p) =>
          p.id === productId
            ? {
                ...p,
                ...(box.name ? { name: box.name } : {}),
                ...(box.total != null ? { price: Number(box.total) } : {}),
              }
            : p,
        ),
      );
    }
  };
  // لو البوكس اتعدّل قبل ما المزامنة دي تتعمل، المتجر يتصلّح لوحده أول ما الموقع يفتح
  useEffect(() => {
    setCatalog((prev) =>
      prev.map((p) => {
        const box = boxes.find((b) => BOX_PRODUCT_IDS[b.id] === p.id);
        return box && (p.name !== box.name || p.price !== Number(box.total))
          ? { ...p, name: box.name, price: Number(box.total) }
          : p;
      }),
    );
    // مرة واحدة بس عند الفتح — بعد كده المزامنة بتحصل لحظة الحفظ
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveProduct = (product) => {
    showDone();
    if (product.id) {
      setCatalog((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, ...product } : p)),
      );
      // لو المنتج ده بوكس جاهز، تعديله يسمع في تبويب البوكسات والرئيسية وبنّاء الهدية
      const boxId = Object.keys(BOX_PRODUCT_IDS).find(
        (id) => BOX_PRODUCT_IDS[id] === product.id,
      );
      if (boxId) {
        setBoxes((prev) =>
          prev.map((b) =>
            b.id === Number(boxId)
              ? {
                  ...b,
                  ...(product.name ? { name: product.name } : {}),
                  ...(product.price != null
                    ? { total: Number(product.price) }
                    : {}),
                }
              : b,
          ),
        );
      }
    } else {
      setCatalog((prev) => [...prev, { ...product, id: catalogMeta.nextId }]);
      setCatalogMeta((prev) => ({ ...prev, nextId: prev.nextId + 1 }));
    }
  };
  const deleteProduct = (id) => {
    showDone();
    setCatalog((prev) => prev.filter((p) => p.id !== id));
    if (seedProducts.some((p) => p.id === id)) {
      setCatalogMeta((prev) => ({
        ...prev,
        deletedSeedIds: [...new Set([...prev.deletedSeedIds, id])],
      }));
    }
  };
  const resetCatalog = () => {
    showDone();
    // البوكسات المعدّلة تفضل زي ما هي — منتجاتها في المتجر ترجع بنفس اسمها وسعرها الحالي
    setCatalog(
      seedProducts.map((p) => {
        const box = boxes.find((b) => BOX_PRODUCT_IDS[b.id] === p.id);
        return box ? { ...p, name: box.name, price: Number(box.total) } : p;
      }),
    );
    setCatalogMeta((prev) => ({
      ...prev,
      deletedSeedIds: [],
      nextId: Math.max(
        prev.nextId,
        Math.max(0, ...seedProducts.map((p) => p.id)) + 1,
      ),
    }));
  };

  // طلبات هدايا الشركات — بتظهر للأدمن في لوحة التحكم
  const [corpRequests, setCorpRequests] = useState(() =>
    load("hadiya-corporate", []),
  );
  useEffect(() => {
    localStorage.setItem("hadiya-corporate", JSON.stringify(corpRequests));
  }, [corpRequests]);
  // الشكاوى والمقترحات — بتتسجل وتظهر للأدمن في الداشبورد
  const [feedbackList, setFeedbackList] = useState(() =>
    load("hadiya-feedback", []),
  );
  useEffect(() => {
    localStorage.setItem("hadiya-feedback", JSON.stringify(feedbackList));
  }, [feedbackList]);
  const addFeedback = (item) => {
    showDone();
    setFeedbackList((prev) => [
      { ...item, userEmail: currentUser?.email || "" },
      ...prev,
    ]);
  };
  const deleteFeedback = (id) => {
    showDone();
    setFeedbackList((prev) => prev.filter((f) => f.id !== id));
  };
  const [groupGifts, setGroupGifts] = useState(() =>
    load("hadiya-group-gifts", []),
  );
  useEffect(() => {
    localStorage.setItem("hadiya-group-gifts", JSON.stringify(groupGifts));
  }, [groupGifts]);
  const createGroupGift = (gift) => {
    showDone();
    setGroupGifts((prev) => [gift, ...prev]);
  };
  const contributeGroupGift = (id, contribution) =>
    setGroupGifts((prev) => {
      const exists = prev.some((g) => g.id === id);
      if (!exists && sharedGroupGift && sharedGroupGift.id === id) {
        return [
          {
            ...sharedGroupGift,
            contributions: [...sharedGroupGift.contributions, contribution],
          },
          ...prev,
        ];
      }
      return prev.map((g) =>
        g.id === id
          ? { ...g, contributions: [...g.contributions, contribution] }
          : g,
      );
    });
  // إعدادات الموقع — الأدمن يعدّلها من الداشبورد وتسمع عند العميل فورًا
  const [settings, setSettings] = useState(() => ({
    deliveryFee: 60,
    freeThreshold: 1000,
    dealDiscount: 25,
    promoAr: "",
    promoEn: "",
    ...load("hadiya-settings", {}),
  }));
  useEffect(() => {
    localStorage.setItem("hadiya-settings", JSON.stringify(settings));
  }, [settings]);
  // أكواد الخصم — قابلة للإضافة والحذف من الداشبورد
  const [couponsList, setCouponsList] = useState(() =>
    load("hadiya-coupons", Object.values(seedCoupons)),
  );
  useEffect(() => {
    localStorage.setItem("hadiya-coupons", JSON.stringify(couponsList));
  }, [couponsList]);
  const saveCoupon = (coupon) => {
    showDone();
    setCouponsList((prev) => [
      ...prev.filter((c) => c.code !== coupon.code),
      coupon,
    ]);
  };
  const deleteCoupon = (code) => {
    showDone();
    setCouponsList((prev) => prev.filter((c) => c.code !== code));
  };
  // كوبون العميل طبّقه وبعدين الأدمن حذفه أو عدّله — النسخة المحفوظة ما تفضلش شغالة
  useEffect(() => {
    if (
      coupon &&
      !couponsList.some(
        (c) =>
          c.code === coupon.code &&
          c.value === coupon.value &&
          c.type === coupon.type,
      )
    )
      setCoupon(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [couponsList]);
  const addCorpRequest = (req) => {
    showDone();
    setCorpRequests((prev) => [
      { ...req, userEmail: currentUser?.email || "" },
      ...prev,
    ]);
  };

  // نقاط الولاء — نقطة لكل 10 جنيه، وكل 100 نقطة = 50 جنيه خصم
  const [pointsMap, setPointsMap] = useState(() => load("hadiya-points", {}));
  useEffect(() => {
    localStorage.setItem("hadiya-points", JSON.stringify(pointsMap));
  }, [pointsMap]);
  const [usePoints, setUsePoints] = useState(() =>
    load("hadiya-use-points", false),
  );
  useEffect(() => {
    localStorage.setItem("hadiya-use-points", JSON.stringify(usePoints));
  }, [usePoints]);
  // عجلة الحظ — لفة واحدة في اليوم لكل عميل
  const [wheelSpins, setWheelSpins] = useState(() => load("hadiya-wheel", {}));
  useEffect(() => {
    localStorage.setItem("hadiya-wheel", JSON.stringify(wheelSpins));
  }, [wheelSpins]);
  const spinWheel = (prize) => {
    setWheelSpins((prev) => ({
      ...prev,
      [currentUser.email]: {
        date: new Date().toISOString().slice(0, 10),
        prize,
      },
    }));
    if (prize.points) {
      setPointsMap((prev) => ({
        ...prev,
        [currentUser.email]: (prev[currentUser.email] || 0) + prize.points,
      }));
    }
  };

  // الحسابات التجريبية — المستخدمين والجلسة في localStorage
  const [users, setUsers] = useState(() => {
    const stored = load("hadiya-users", []);
    return stored.some((u) => u.role === "admin")
      ? stored
      : [ADMIN_USER, ...stored];
  });
  const [session, setSession] = useState(() => {
    const stored = load("hadiya-session", null);
    // جلسة قديمة (إيميل بس) أو منتهية = تسجيل خروج تلقائي بعد 7 أيام
    if (!stored || typeof stored !== "object" || stored.expires < Date.now())
      return null;
    return stored;
  });
  useEffect(() => {
    localStorage.setItem("hadiya-users", JSON.stringify(users));
  }, [users]);
  useEffect(() => {
    localStorage.setItem("hadiya-session", JSON.stringify(session));
  }, [session]);
  const startSession = (email) =>
    setSession({ email, expires: Date.now() + 7 * 24 * 60 * 60 * 1000 });
  const currentUser = users.find((u) => u.email === session?.email) || null;
  const isAdmin = currentUser?.role === "admin";
  // الأدمن يدخل على الـ Dashboard على طول — الرئيسية للمعاينة بس لما يطلبها
  // (لازم قبل أي return بدري عشان ترتيب الـ hooks ما يتغيرش مع الدخول والخروج)
  const [adminPreview, setAdminPreview] = useState(false);
  useEffect(() => {
    if (isAdmin && page === "home" && !adminPreview) setPage("admin");
  }, [isAdmin, page, adminPreview]);

  const login = async (email, password) => {
    const u = users.find((x) => x.email === email.trim().toLowerCase());
    if (!u) return "wrong";
    if (u.passwordHash) {
      if ((await hashPassword(password, u.salt)) !== u.passwordHash)
        return "wrong";
    } else if (u.password === password) {
      // حساب قديم بكلمة مرور مكشوفة — نشفّرها ونمسح المكشوفة أول ما يدخل
      const salt = makeSalt();
      const passwordHash = await hashPassword(password, salt);
      setUsers((prev) =>
        prev.map((x) =>
          x.email === u.email
            ? { name: x.name, email: x.email, role: x.role, salt, passwordHash }
            : x,
        ),
      );
    } else {
      return "wrong";
    }
    startSession(u.email);
    // الأدمن على الداشبورد، واليوزر العادي على الموقع نفسه
    setPage(u.role === "admin" ? "admin" : "home");
    return null;
  };

  const register = async (name, email, password) => {
    const e = email.trim().toLowerCase();
    if (users.some((x) => x.email === e)) return "exists";
    const salt = makeSalt();
    const passwordHash = await hashPassword(password, salt);
    setUsers((prev) => [
      ...prev,
      { name: name.trim(), email: e, salt, passwordHash, role: "user" },
    ]);
    startSession(e);
    setPage("home");
    return null;
  };

  const changePassword = async (current, next) => {
    if (!currentUser) return "wrong";
    if (currentUser.passwordHash) {
      if (
        (await hashPassword(current, currentUser.salt)) !==
        currentUser.passwordHash
      )
        return "wrong";
    } else if (currentUser.password !== current) {
      return "wrong";
    }
    const salt = makeSalt();
    const passwordHash = await hashPassword(next, salt);
    setUsers((prev) =>
      prev.map((x) =>
        x.email === currentUser.email
          ? { name: x.name, email: x.email, role: x.role, salt, passwordHash }
          : x,
      ),
    );
    return null;
  };

  const logout = () => {
    setSession(null);
    setPage("home");
  };
  const [reviews, setReviews] = useState(() =>
    load("hadiya-reviews", seedReviews),
  );

  // تذكير بالمناسبات — كل مستخدم يشوف مناسباته هو بس
  const [reminders, setReminders] = useState(() =>
    load("hadiya-reminders", []),
  );
  useEffect(() => {
    localStorage.setItem("hadiya-reminders", JSON.stringify(reminders));
  }, [reminders]);
  const myReminders = currentUser
    ? reminders.filter((r) => r.userEmail === currentUser.email)
    : [];
  const upcomingReminder = myReminders
    .map((r) => ({ ...r, days: daysUntil(r.date) }))
    .filter((r) => r.days <= 7)
    .sort((a, b) => a.days - b.days)[0];
  const addReminder = (reminder) =>
    setReminders((prev) => [
      ...prev,
      { ...reminder, userEmail: currentUser?.email || "" },
    ]);
  const deleteReminder = (id) =>
    setReminders((prev) => prev.filter((r) => r.id !== id));

  // حفظ تلقائي في localStorage مع كل تغيير — البيانات ما تضيعش مع الريلود
  useEffect(() => {
    localStorage.setItem("hadiya-orders", JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    localStorage.setItem("hadiya-reviews", JSON.stringify(reviews));
  }, [reviews]);

  const updateOrderStatus = (number, status) => {
    // كل تغيير حالة بيتسجل بتوقيته عشان صفحة تتبع الطلب تعرضه
    setOrders((prev) =>
      prev.map((o) =>
        o.number === number && o.status !== status
          ? {
              ...o,
              status,
              statusHistory: [
                ...(o.statusHistory || []),
                { status, at: new Date().toISOString() },
              ],
            }
          : o,
      ),
    );
  };

  const addReview = (productId, review) => {
    // تقييم واحد لكل عميل لكل منتج — التقييم الجديد بيستبدل القديم بتاعه
    setReviews((prev) => ({
      ...prev,
      [productId]: [
        { ...review, userEmail: currentUser?.email || "" },
        ...(prev[productId] || []).filter(
          (r) => r.userEmail !== currentUser?.email,
        ),
      ],
    }));
  };
  const deleteReview = (productId, index) => {
    showDone();
    setReviews((prev) => ({
      ...prev,
      [productId]: (prev[productId] || []).filter((_, i) => i !== index),
    }));
  };

  const placeOrder = (order) => {
    setOrders((prev) => [
      {
        ...order,
        userEmail: currentUser?.email || "",
        statusHistory: [{ status: order.status, at: new Date().toISOString() }],
      },
      ...prev,
    ]);
    setPointsMap((prev) => ({
      ...prev,
      [currentUser.email]:
        Math.max(0, (prev[currentUser.email] || 0) - (order.pointsUsed || 0)) +
        Math.floor(order.total / 10),
    }));
    setUsePoints(false);
    if (appliedVoucher && order.voucherUsed > 0) {
      setVouchers((prev) =>
        prev.map((v) =>
          v.code === appliedVoucher.code
            ? { ...v, balance: v.balance - order.voucherUsed }
            : v,
        ),
      );
      setAppliedVoucher(null);
    }
    setCartItems([]);
    setCoupon(null);
  };

  // رقم طلب جاي من «حسابي» أو من تأكيد الطلب — صفحة التتبع تعرضه على طول
  const [trackPrefill, setTrackPrefill] = useState(null);
  const goTrack = (number) => {
    setTrackPrefill(number ?? null);
    go("track");
  };

  const go = (next) => {
    // الأدمن لما يختار الرئيسية بنفسه دي معاينة، غير كده يرجع للداشبورد
    if (isAdmin) setAdminPreview(next === "home");
    setPage(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    go("product");
  };

  // entry: { key, name, emoji, price, qty } — لو نفس الـ key موجود نزود الكمية
  const addToCart = (entry) => {
    showDone();
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === entry.key);
      if (existing) {
        return prev.map((item) =>
          item.key === entry.key
            ? { ...item, qty: item.qty + entry.qty }
            : item,
        );
      }
      return [...prev, entry];
    });
  };

  const updateQty = (key, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeItem = (key) =>
    setCartItems((prev) => prev.filter((item) => item.key !== key));

  // اللي يمسح QR الكارت يشوف رسالته على طول من غير ما يسجل دخول —
  // المستلم ممكن ما يكونش عنده حساب أصلًا، والرسالة ما تستناش
  if (page === "msg" && cardMessage) {
    return (
      <div className="min-h-screen bg-beige font-cairo text-ink">
        <CardMessage
          message={cardMessage}
          lang={lang}
          onStartBuilder={() => go("builder")}
        />
      </div>
    );
  }

  // بوابة الدخول: محدش يتصفح الموقع من غير حساب
  if (!currentUser) {
    return (
      <Login
        t={t}
        lang={lang}
        onLogin={login}
        onRegister={register}
        onToggleLang={() => setLang((l) => (l === "ar" ? "en" : "ar"))}
        theme={theme}
        onToggleTheme={() =>
          setTheme((th) => (th === "dark" ? "light" : "dark"))
        }
      />
    );
  }

  // اليوزر العادي يشوف طلباته بس — الأدمن يشوف الكل
  const cartItems = cartsMap[currentUser.email] || [];
  const wishlist = wishlistsMap[currentUser.email] || [];
  const setCartItems = (updater) =>
    setCartsMap((prev) => ({
      ...prev,
      [currentUser.email]:
        typeof updater === "function"
          ? updater(prev[currentUser.email] || [])
          : updater,
    }));
  const toggleWishlist = (product) =>
    setWishlistsMap((prev) => {
      const mine = prev[currentUser.email] || [];
      return {
        ...prev,
        [currentUser.email]: mine.includes(product.id)
          ? mine.filter((id) => id !== product.id)
          : [...mine, product.id],
      };
    });
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const visibleOrders = isAdmin
    ? orders
    : orders.filter((o) => o.userEmail === currentUser.email);
  const myPoints = pointsMap[currentUser.email] || 0;

  return (
    <div className="min-h-screen bg-beige font-cairo text-ink">
      <ScrollProgress />
      {!isAdmin && (
        <PromoBar
          lang={lang}
          onNavigate={go}
          customMessage={lang === "ar" ? settings.promoAr : settings.promoEn}
          freeThreshold={settings.freeThreshold}
          couponsList={couponsList}
        />
      )}
      {!isAdmin && upcomingReminder && page !== "account" && (
        <button
          type="button"
          onClick={() => go("account")}
          className="block w-full bg-gold px-4 py-2.5 text-center text-sm font-bold text-white transition hover:opacity-90"
        >
          {lang === "ar"
            ? `🔔 قربت مناسبة: ${upcomingReminder.occasion} ${upcomingReminder.person} ${upcomingReminder.days === 0 ? "النهارده!" : upcomingReminder.days === 1 ? "بكرة!" : `بعد ${upcomingReminder.days} يوم`} — جهّز الهدية من دلوقتي 🎁`
            : `🔔 Coming up: ${upcomingReminder.person}'s occasion ${upcomingReminder.days === 0 ? "is today!" : upcomingReminder.days === 1 ? "is tomorrow!" : `in ${upcomingReminder.days} days`} — prepare the gift now 🎁`}
        </button>
      )}
      <Navbar
        onNavigate={go}
        currentPage={page}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        t={t}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "ar" ? "en" : "ar"))}
        theme={theme}
        onToggleTheme={() =>
          setTheme((th) => (th === "dark" ? "light" : "dark"))
        }
        user={currentUser}
        isAdmin={isAdmin}
        onLogout={logout}
      />
      <div key={page} className="page-enter">
        {page === "home" && (
          <Home
            onStartBuilder={() => go("builder")}
            onAddToCart={addToCart}
            t={t}
            lang={lang}
            products={catalog}
            boxes={boxes}
            settings={settings}
          />
        )}
        {page === "builder" && (
          <GiftBuilder
            onAddToCart={addToCart}
            t={t}
            lang={lang}
            boxes={boxes}
          />
        )}
        {page === "shop" && (
          <Shop
            products={catalog}
            onSelectProduct={openProduct}
            onAddToCart={addToCart}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            reviews={reviews}
            t={t}
            lang={lang}
          />
        )}
        {page === "product" && (
          <Product
            products={catalog}
            product={selectedProduct}
            onBack={() => go("shop")}
            onSelectProduct={openProduct}
            onAddToCart={addToCart}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            reviews={reviews}
            onAddReview={addReview}
            t={t}
            lang={lang}
            userName={currentUser.name}
          />
        )}
        {page === "wishlist" && (
          <Wishlist
            products={catalog}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            onSelectProduct={openProduct}
            onAddToCart={addToCart}
            onGoShop={() => go("shop")}
            t={t}
            lang={lang}
          />
        )}
        {page === "cart" && (
          <Cart
            cartItems={cartItems}
            onUpdateQty={updateQty}
            onRemove={removeItem}
            onCheckout={() => go("checkout")}
            onContinueShopping={() => go("shop")}
            coupon={coupon}
            onSetCoupon={setCoupon}
            voucher={appliedVoucher}
            points={myPoints}
            usePoints={usePoints}
            onTogglePoints={setUsePoints}
            onApplyVoucher={applyVoucher}
            onRemoveVoucher={() => setAppliedVoucher(null)}
            settings={settings}
            couponsList={couponsList}
            t={t}
            lang={lang}
          />
        )}
        {page === "checkout" && (
          <Checkout
            products={catalog}
            cartItems={cartItems}
            onPlaceOrder={placeOrder}
            onBackToCart={() => go("cart")}
            onTrackOrder={goTrack}
            onAddToCart={addToCart}
            voucher={appliedVoucher}
            points={myPoints}
            usePoints={usePoints}
            coupon={coupon}
            t={t}
            lang={lang}
            userName={currentUser.name}
            settings={settings}
          />
        )}
        {page === "account" && (
          <Account
            orders={visibleOrders}
            onGoShop={() => go("shop")}
            onTrack={goTrack}
            t={t}
            lang={lang}
            reminders={myReminders}
            onAddReminder={addReminder}
            onDeleteReminder={deleteReminder}
            points={myPoints}
            onChangePassword={changePassword}
          />
        )}
        {page === "track" && (
          <TrackOrder
            orders={visibleOrders}
            initialNumber={trackPrefill}
            onTrackAgain={() => setTrackPrefill(null)}
            t={t}
            lang={lang}
          />
        )}
        {page === "shared" && sharedBox && (
          <SharedBox
            box={sharedBox}
            onAddToCart={addToCart}
            onStartBuilder={() => go("builder")}
            t={t}
            lang={lang}
          />
        )}
        {page === "feedback" && (
          <Feedback
            lang={lang}
            userName={currentUser.name}
            onSubmit={addFeedback}
          />
        )}
        {page === "about" && (
          <About lang={lang} onStartBuilder={() => go("builder")} />
        )}
        {page === "voucher" && (
          <Voucher vouchers={vouchers} onBuy={buyVoucher} t={t} lang={lang} />
        )}
        {page === "corporate" && (
          <Corporate lang={lang} onRequest={addCorpRequest} />
        )}
        {page === "wheel" && (
          <Wheel
            lang={lang}
            lastSpin={wheelSpins[currentUser.email]}
            onSpin={spinWheel}
            couponsList={couponsList}
          />
        )}
        {page === "occasions" && (
          <Occasions
            products={catalog}
            onSelectProduct={openProduct}
            onStartBuilder={() => go("builder")}
            onGoShop={() => go("shop")}
            t={t}
            lang={lang}
          />
        )}
        {page === "group" && (
          <GroupGift
            gifts={groupGifts}
            sharedGift={sharedGroupGift}
            onCreate={createGroupGift}
            onContribute={contributeGroupGift}
            t={t}
            lang={lang}
            userName={currentUser.name}
          />
        )}
        {page === "msg" && cardMessage && (
          <CardMessage
            message={cardMessage}
            lang={lang}
            onStartBuilder={() => go("builder")}
          />
        )}
        {page === "admin" && isAdmin && (
          <Admin
            orders={orders}
            reviews={reviews}
            onUpdateOrderStatus={updateOrderStatus}
            t={t}
            lang={lang}
            products={catalog}
            onSaveProduct={saveProduct}
            onDeleteProduct={deleteProduct}
            onResetCatalog={resetCatalog}
            corpRequests={corpRequests}
            settings={settings}
            onSaveSettings={(next) => {
              showDone();
              setSettings(next);
            }}
            boxes={boxes}
            onSaveBox={saveBox}
            couponsList={couponsList}
            onSaveCoupon={saveCoupon}
            onDeleteCoupon={deleteCoupon}
            feedbackList={feedbackList}
            onDeleteFeedback={deleteFeedback}
            onChangePassword={changePassword}
            onDeleteReview={deleteReview}
          />
        )}
      </div>
      <Footer onNavigate={go} t={t} lang={lang} isAdmin={isAdmin} />
      {!isAdmin && <WhatsAppButton lang={lang} />}
    </div>
  );
}

export default App;
