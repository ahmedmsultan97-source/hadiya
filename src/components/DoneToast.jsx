import { useEffect, useState } from "react";

// رسالة «تم ✓» — بتظهر بس لما showDone() تتنادى بعد تنفيذ فعلي، مش مع أي ضغطة زرار
export default function DoneToast() {
  const [show, setShow] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let timer;
    const onDone = () => {
      setShow(true);
      setTick((n) => n + 1);
      clearTimeout(timer);
      timer = setTimeout(() => setShow(false), 1300);
    };
    window.addEventListener("hadiya-done", onDone);
    return () => {
      window.removeEventListener("hadiya-done", onDone);
      clearTimeout(timer);
    };
  }, []);

  if (!show) return null;
  const ar = document.documentElement.lang !== "en";
  return (
    <div
      key={tick}
      className="done-pop pointer-events-none fixed bottom-24 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-rose-dark px-5 py-2.5 font-black text-white shadow-xl"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm text-rose-dark">
        ✓
      </span>
      {ar ? "تم" : "Done"}
    </div>
  );
}
