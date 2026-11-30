"use client";

import { IconWhatsApp } from "@/components/icons";
import { useSite } from "@/components/site-provider";
import { whatsappUrl } from "@/lib/site";

export function Hero() {
  const { t } = useSite();

  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 md:pt-36">
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-16 md:px-6 md:pb-24 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-ink/50 uppercase">{t.hero.kicker}</p>
          <h1 className="mt-5 font-display text-[2.7rem] leading-[0.92] font-bold tracking-tight text-ink sm:text-6xl lg:text-7xl">
            <span className="block">FLAQMAN</span>
            <span className="block">FUTBOL KLUBU</span>
            <span className="mt-5 block h-1 w-14 bg-gold" aria-hidden="true" />
            <span className="mt-4 block max-w-3xl text-[1.55rem] leading-tight font-medium text-ink sm:text-4xl">
              <span className="sr-only"> — </span>
              {t.hero.titleAccent}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70 md:text-lg">{t.hero.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl(t.hero.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-white transition hover:bg-carrot-hover"
            >
              <IconWhatsApp className="h-5 w-5" />
              {t.hero.whatsapp}
            </a>
            <a
              href="#groups"
              className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-6 py-3.5 font-semibold text-ink transition hover:border-gold hover:bg-carrot-soft"
            >
              {t.hero.program}
            </a>
          </div>
        </div>

        <aside className="rounded-3xl border border-black/8 bg-white p-6 shadow-[0_16px_40px_rgba(0,0,0,0.06)]">
          <p className="text-xs tracking-[0.24em] text-ink/45 uppercase">Bakı</p>
          <p className="mt-3 font-display text-[1.7rem] leading-[1.15] text-balance text-ink">
            Özbəkistan küçəsi 1
          </p>
          <p className="mt-6 text-sm tracking-[0.18em] text-ink">U-7 · U-9 · U-11 · U-13</p>
          <div className="mt-6 h-px bg-black/10" />
          <p className="mt-5 text-sm leading-relaxed text-ink/55">flaqmanfk.az</p>
        </aside>
      </div>

      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <img
          src="/images/gallery/team.jpg"
          alt={t.gallery.teamAlt}
          className="aspect-[3/2] w-full rounded-3xl object-cover object-center"
        />
      </div>

      <div className="relative mx-auto mt-8 grid max-w-6xl gap-3 px-4 pb-8 md:grid-cols-3 md:px-6">
        {t.pillars.map((pillar, index) => (
          <article key={pillar.title} className="rounded-2xl border border-black/8 bg-white p-5">
            <p className="font-display text-sm tracking-[0.18em] text-ink/35" aria-hidden="true">
              0{index + 1}
            </p>
            <h2 className="mt-3 font-display text-xl leading-tight text-ink">{pillar.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">{pillar.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
