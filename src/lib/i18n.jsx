import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext(null);
export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("lang") || "ar";
    } catch {
      return "ar";
    }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* private mode */
    }
  }, [lang]);
  const tr = (ar, en) => (lang === "ar" ? ar : en);
  const pick = (o) => o[lang];
  return (
    <Ctx.Provider
      value={{
        lang,
        tr,
        pick,
        toggle: () => setLang(lang === "ar" ? "en" : "ar"),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
export const useLang = () => useContext(Ctx);
export function useSeo(title, description) {
  useEffect(() => {
    document.title = `${title} | SIMPLE`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [title, description]);
}
