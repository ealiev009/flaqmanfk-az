"use client";

import { useEffect, useState } from "react";
import { Photo } from "@/components/photo";
import { IconClose, IconMenu } from "@/components/icons";
import { useSite } from "@/components/site-provider";
import type { Lang } from "@/lib/i18n";

const langs: Lang[] = ["az", "ru", "en"];

export function Header() {
  const { t, lang, setLang } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = t.nav
      .map((item) => document.querySelector(item.href))
      .filter((node): node is Element => node instanceof Element);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.05, 0.2, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [t.nav]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const closeAndGo = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition ${
        scrolled || open
          ? "border-black/10 bg-[#ededed]/95 backdrop-blur-xl"
          : "border-transparent bg-[#ededed]"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center gap-3 px-4 md:h-20 md:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-3" onClick={closeAndGo}>
          <Photo
            src="/images/logo.png"
            alt={t.logoAlt}
            initials="FF"
            compact
            className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-black/15"
          />
          <span className="min-w-0 leading-none">
            <span className="block font-display text-[0.95rem] tracking-[0.14em] text-ink md:text-base">
              FLAQMAN
            </span>
            <span className="mt-1 block truncate text-[0.62rem] tracking-[0.22em] text-ink/55">
              FUTBOL KLUBU
            </span>
          </span>
        </a>

        <nav className="ml-6 hidden items-center gap-6 lg:flex" aria-label="FLAQMAN">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-[0.82rem] tracking-wide transition hover:text-ink ${
                active === item.href.slice(1) ? "font-semibold text-ink" : "text-ink/60"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:gap-3">
          <div className="flex rounded-full border border-black/10 bg-white p-1" role="group" aria-label="Language">
            {langs.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`rounded-full px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.14em] ${
                  lang === code ? "bg-gold font-bold text-white" : "text-ink/60 hover:text-ink"
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <a
            href="#trial"
            className="hidden rounded-full bg-gold px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-carrot-hover sm:inline-flex"
          >
            <span className="sm:hidden">{t.headerCtaShort}</span>
            <span className="hidden sm:inline lg:hidden">{t.headerCtaShort}</span>
            <span className="hidden lg:inline">{t.headerCta}</span>
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-black/15 text-ink lg:hidden"
            aria-expanded={open}
            aria-label={open ? t.menuClose : t.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-black/10 bg-[#ededed] px-4 py-4 lg:hidden">
          <nav className="flex flex-col" aria-label="FLAQMAN">
            {t.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeAndGo}
                className="border-b border-black/10 py-3 text-lg text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#trial"
            onClick={closeAndGo}
            className="mt-4 flex items-center justify-center rounded-full bg-gold px-4 py-3 font-semibold text-white hover:bg-carrot-hover"
          >
            {t.headerCta}
          </a>
        </div>
      )}
    </header>
  );
}
