"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dictionary, type Dictionary, type Lang } from "@/lib/i18n";
import { type AgeId } from "@/lib/site";

type SiteContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
  age: AgeId | "";
  setAge: (age: AgeId | "") => void;
  highlightAge: boolean;
  enroll: (age: AgeId) => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

function scrollToId(id: string) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({
    behavior: reduced ? "auto" : "smooth",
    block: "start",
  });
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("az");
  const [age, setAge] = useState<AgeId | "">("");
  const [highlightAge, setHighlightAge] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("flaqman-lang");
    if (saved === "az" || saved === "ru" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dictionary[lang].metaTitle;
    window.localStorage.setItem("flaqman-lang", lang);
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);

  const enroll = (next: AgeId) => {
    setAge(next);
    setHighlightAge(true);
    window.setTimeout(() => setHighlightAge(false), 1600);
    scrollToId("trial");
  };

  const value = useMemo(
    () => ({ lang, setLang, t: dictionary[lang], age, setAge, highlightAge, enroll }),
    [lang, age, highlightAge],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const value = useContext(SiteContext);
  if (!value) throw new Error("useSite must be used within SiteProvider");
  return value;
}
