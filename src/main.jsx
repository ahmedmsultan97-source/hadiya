import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import DoneToast from "./components/DoneToast.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    <DoneToast />
  </StrictMode>,
);

// إخفاء شاشة التحميل بعد ما الموقع يرسم
requestAnimationFrame(() => {
  setTimeout(() => {
    const splash = document.getElementById("splash");
    if (splash) {
      splash.style.opacity = "0";
      setTimeout(() => splash.remove(), 500);
    }
  }, 650);
});
