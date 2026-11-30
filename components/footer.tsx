"use client";

import { Photo } from "@/components/photo";
import { useSite } from "@/components/site-provider";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, SITE_URL } from "@/lib/site";

export function Footer() {
  const { t } = useSite();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10 bg-[#e4e4e4]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 md:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <a href="#top" className="flex items-center gap-3">
            <Photo
              src="/images/logo.png"
              alt={t.logoAlt}
              initials="FF"
              compact
              className="h-12 w-12 rounded-full object-cover ring-1 ring-black/15"
            />
            <span>
              <span className="block font-display tracking-[0.14em] text-ink">FLAQMAN FUTBOL KLUBU</span>
              <span className="mt-1 block text-sm text-ink/55">{t.footer.tagline}</span>
            </span>
          </a>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink/70" aria-label="FLAQMAN">
            {t.nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-3 border-t border-black/10 pt-6 text-sm text-ink/55 md:flex-row">
          <p>
            © {year} {t.footer.rights}
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <a href={`tel:${PHONE_TEL}`} className="hover:text-ink">
              {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`} className="hover:text-ink">
              {EMAIL}
            </a>
            <a href={SITE_URL} className="hover:text-ink">
              flaqmanfk.az
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
