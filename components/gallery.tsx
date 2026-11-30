"use client";

import { useState } from "react";
import { useSite } from "@/components/site-provider";
import { featurePhotos, playerPhotos } from "@/lib/gallery";

const PREVIEW = 12;

export function Gallery() {
  const { t } = useSite();
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? playerPhotos : playerPhotos.slice(0, PREVIEW);
  const featureAlts = [t.gallery.actionAlt, t.gallery.huddleAlt];

  return (
    <section id="team" className="scroll-mt-28 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <p className="text-xs font-semibold tracking-[0.28em] text-ink/50 uppercase">{t.gallery.eyebrow}</p>
        <h2 className="mt-3 max-w-xl font-display text-4xl leading-tight text-ink md:text-5xl">{t.gallery.title}</h2>
        <p className="mt-4 max-w-xl text-ink/65">{t.gallery.lead}</p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {featurePhotos.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={featureAlts[index]}
              className="aspect-[3/2] w-full rounded-3xl object-cover"
            />
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((src) => (
            <img
              key={src}
              src={src}
              alt={t.gallery.playerAlt}
              loading="lazy"
              className="aspect-[3/4] w-full rounded-2xl object-cover object-[center_30%]"
            />
          ))}
        </div>

        {!expanded && playerPhotos.length > PREVIEW ? (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="mt-8 inline-flex rounded-full border border-black/15 bg-white px-6 py-3 font-semibold text-ink transition hover:border-gold hover:bg-carrot-soft"
          >
            {t.gallery.more}
          </button>
        ) : null}
      </div>
    </section>
  );
}
