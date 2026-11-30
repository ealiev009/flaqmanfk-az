"use client";

import { useSite } from "@/components/site-provider";

export function About() {
  const { t } = useSite();

  return (
    <section id="about" className="scroll-mt-28 border-t border-black/8 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-ink/50 uppercase">{t.about.eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] text-ink md:text-5xl">{t.about.title}</h2>
          <p className="mt-5 text-lg text-ink/80">{t.about.lead}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/65">{t.about.body}</p>
        </div>
        <div className="grid gap-3">
          {t.about.cards.map((card) => (
            <article key={card.title} className="rounded-2xl border border-black/8 bg-white px-5 py-4">
              <h3 className="text-sm tracking-[0.16em] text-ink/45 uppercase">{card.title}</h3>
              <p className="mt-2 text-lg text-ink">{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
