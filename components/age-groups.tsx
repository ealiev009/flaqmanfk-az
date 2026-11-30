"use client";

import { useSite } from "@/components/site-provider";
import { ageGroups, type AgeId } from "@/lib/site";

export function AgeGroups() {
  const { t, enroll } = useSite();

  return (
    <section id="groups" className="scroll-mt-28 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <p className="text-xs font-semibold tracking-[0.28em] text-ink/50 uppercase">{t.groups.eyebrow}</p>
        <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display text-4xl text-ink md:text-5xl">{t.groups.title}</h2>
          <p className="max-w-md text-sm leading-relaxed text-ink/60 md:text-right">{t.groups.lead}</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {ageGroups.map((group) => {
            const copy = t.groups.ages[group.id];
            const featured = group.id === "10-11";
            return (
              <article
                key={group.id}
                className={`flex flex-col rounded-3xl border p-6 ${
                  featured ? "border-gold/30 bg-carrot-soft" : "border-black/8 bg-[#f7f7f7]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className={`font-display text-5xl leading-none ${featured ? "text-gold" : "text-ink"}`}>{group.code}</p>
                  <p className="rounded-full border border-black/15 px-3 py-1 text-sm text-ink">{copy.range}</p>
                </div>
                <p className="mt-6 text-xs tracking-[0.2em] text-ink/45 uppercase">{t.groups.focus}</p>
                <p className="mt-2 flex-1 text-lg leading-relaxed text-ink/80">{copy.text}</p>
                <button
                  type="button"
                  onClick={() => enroll(group.id as AgeId)}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-gold px-4 py-3 font-semibold text-white transition hover:bg-carrot-hover sm:w-auto"
                >
                  {t.groups.enroll}
                </button>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-sm text-ink/50">{t.groups.schedule}</p>
      </div>
    </section>
  );
}
