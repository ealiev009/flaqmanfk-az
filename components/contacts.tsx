"use client";

import { IconWhatsApp } from "@/components/icons";
import { useSite } from "@/components/site-provider";
import {
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  googleDirectionsUrl,
  mapsEmbed,
  wazeUrl,
  whatsappUrl,
} from "@/lib/site";

export function Contacts() {
  const { t, lang } = useSite();

  return (
    <section id="contacts" className="scroll-mt-28 border-t border-black/8 bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:px-6 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-ink/50 uppercase">{t.contacts.eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl">{t.contacts.title}</h2>
          <p className="mt-4 text-ink/65">{t.contacts.lead}</p>

          <dl className="mt-8 space-y-5">
            <div>
              <dt className="text-xs tracking-[0.18em] text-ink/45 uppercase">{t.contacts.phone}</dt>
              <dd className="mt-2 flex flex-wrap gap-3">
                <a className="text-lg text-ink hover:underline" href={`tel:${PHONE_TEL}`}>
                  {PHONE_DISPLAY}
                </a>
                <a
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
                  href={whatsappUrl(t.hero.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconWhatsApp className="h-4 w-4" />
                  {t.contacts.whatsapp}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.18em] text-ink/45 uppercase">{t.contacts.email}</dt>
              <dd className="mt-2">
                <a className="text-lg text-ink hover:underline" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.18em] text-ink/45 uppercase">{t.contacts.addressLabel}</dt>
              <dd className="mt-2 text-lg text-ink">{t.contacts.address}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={googleDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-semibold text-white hover:bg-carrot-hover"
            >
              {t.contacts.google}
            </a>
            <a
              href={wazeUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-[#f3f3f3]"
            >
              {t.contacts.waze}
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-black/10 bg-white">
          <iframe
            key={lang}
            title={t.contacts.mapTitle}
            src={mapsEmbed(lang)}
            className="h-[420px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
