"use client";

import { Photo } from "@/components/photo";
import { useSite } from "@/components/site-provider";
import { staff } from "@/lib/site";

export function Leadership() {
  const { t, lang } = useSite();

  return (
    <section id="leadership" className="scroll-mt-28 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <p className="text-xs font-semibold tracking-[0.28em] text-ink/50 uppercase">{t.leadership.eyebrow}</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl leading-tight text-ink md:text-5xl">{t.leadership.title}</h2>
        <p className="mt-4 max-w-2xl text-ink/65">{t.leadership.lead}</p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {staff.map((person) => (
            <article key={person.id} className="overflow-hidden rounded-3xl border border-black/8 bg-[#f7f7f7]">
              <Photo
                src={person.image}
                alt={person.alt[lang]}
                initials={person.initials}
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="p-5">
                <h3 className="font-display text-2xl text-ink">{person.name}</h3>
                <p className="mt-2 text-sm font-semibold text-ink">{person.role[lang]}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{person.bio[lang]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
