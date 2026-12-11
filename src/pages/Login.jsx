import { useState } from "react";
import Logo from "../components/Logo";

export default function Login({
  t,
  lang,
  onLogin,
  onRegister,
  onToggleLang,
  theme,
  onToggleTheme,
}) {
  const A = t.auth;
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const inputCls = "input input-bordered w-full rounded-2xl text-base";

  const switchMode = (next) => {
    setMode(next);
    setError("");
  };

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password || (mode === "register" && !name.trim())) {
      setError(A.errFill);
      return;
    }
    const err =
      mode === "login"
        ? onLogin(email, password)
        : onRegister(name, email, password);
    if (err) setError(err === "exists" ? A.errExists : A.errWrong);
  };

  return (
    <div className="flex min-h-screen flex-col bg-beige font-cairo text-ink">
      <div className="flex items-center justify-between px-4 py-4">
        <span className="text-3xl font-black text-rose-dark">
          <span className="flex items-center gap-2">
            <Logo className="h-10 w-10" />
            {lang === "ar" ? "هديّة" : "Hadiya"}
          </span>
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="الوضع الليلي"
            className="rounded-full bg-white px-3.5 py-2 text-lg ring-1 ring-beige-dark transition hover:ring-rose"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button
            type="button"
            onClick={onToggleLang}
            className="rounded-full bg-white px-4 py-2 font-black text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige"
          >
            🌐 {t.nav.langBtn}
          </button>
        </div>
      </div>

      <main className="flex flex-1 items-center justify-center px-4 pb-16">
        <div className="card w-full max-w-md bg-base-100 p-7 shadow-md md:p-9">
          <h1 className="text-center text-3xl font-black text-ink">
            {mode === "login" ? A.login : A.register}
          </h1>
          <p className="mt-2 text-center font-semibold text-muted">
            {A.subtitle}
          </p>

          <form onSubmit={submit} className="mt-7 grid gap-4">
            {mode === "register" && (
              <div>
                <label className="mb-1.5 block font-bold">{A.name}</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputCls}
                  placeholder={A.namePh}
                />
              </div>
            )}
            <div>
              <label className="mb-1.5 block font-bold">{A.email}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputCls}
                placeholder="name@email.com"
                dir="ltr"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-bold">{A.password}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputCls}
                placeholder="••••••••"
                dir="ltr"
              />
            </div>

            {error && (
              <div className="alert alert-error font-bold">{error}</div>
            )}

            <button
              type="submit"
              className="btn btn-primary btn-lg w-full rounded-full"
            >
              {mode === "login" ? A.loginBtn : A.registerBtn}
            </button>
          </form>

          <p className="mt-5 text-center font-semibold text-muted">
            {mode === "login" ? A.noAccount : A.haveAccount}{" "}
            <button
              type="button"
              onClick={() =>
                switchMode(mode === "login" ? "register" : "login")
              }
              className="font-black text-rose-dark hover:underline"
            >
              {mode === "login" ? A.createOne : A.loginHere}
            </button>
          </p>

          <div className="mt-6 rounded-2xl bg-beige p-4 text-center text-sm font-semibold text-muted">
            {A.demoTitle}
            <br />
            <span dir="ltr" className="font-black text-ink">
              admin@hadiya.com / admin123
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
