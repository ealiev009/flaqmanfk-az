"use client";

import { IconInstagram } from "@/components/icons";
import { useSite } from "@/components/site-provider";
import { INSTAGRAM_URL, matches } from "@/lib/site";

export function Matches() {
  const { t, lang } = useSite();
  const played = matches.length;
  const wins = matches.filter((match) => match.result.en === "Win").length;
  const goalsFor = matches.reduce((sum, match) => sum + Number(match.score.split(":")[0]), 0);
  const goalsAgainst = matches.reduce((sum, match) => sum + Number(match.score.split(":")[1]), 0);
  const difference = goalsFor - goalsAgainst;

  return (
    <section id="tournaments" className="scroll-mt-28 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <p className="text-xs font-semibold tracking-[0.28em] text-ink/50 uppercase">{t.matches.eyebrow}</p>
        <div className="mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <h2 className="max-w-xl font-display text-4xl leading-tight text-ink md:text-5xl">{t.matches.title}</h2>
            <p className="mt-4 max-w-xl text-ink/65">{t.matches.lead}</p>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3 font-semibold text-ink transition hover:border-gold hover:bg-carrot-soft"
          >
            <IconInstagram className="h-5 w-5" />
            {t.matches.instagram}
          </a>
        </div>

        <div className="mt-10 rounded-3xl border border-black/8 bg-white px-6 py-6 md:px-8">
          <p className="text-xs font-bold tracking-[0.22em] text-gold uppercase">
            {t.matches.summary.league}
            <span className="text-ink/40"> · {t.matches.summary.season}</span>
          </p>
          <p className="mt-3 font-display text-2xl text-ink md:text-3xl">
            {played} {t.matches.summary.games}
            <span className="px-2 text-ink/25">·</span>
            {wins} {t.matches.summary.wins}
          </p>
          <p className="mt-2 text-sm text-ink/65">
            {t.matches.summary.goals}{" "}
            <span className="font-display text-3xl text-gold">
              {goalsFor} : {goalsAgainst}
            </span>{" "}
            <span className="font-semibold text-ink">(+{difference})</span>
          </p>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {matches.map((match) => {
            const [homeScore, awayScore] = match.score.split(":");
            return (
              <article
                key={match.id}
                className="relative overflow-hidden rounded-3xl border border-black/8 bg-white p-6 md:p-8"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold tracking-wide text-white">
                    {match.result[lang]}
                  </span>
                  <span className="text-sm text-ink/60">{match.competition[lang]}</span>
                </div>
                <p className="mt-8 font-display text-6xl leading-none text-gold md:text-7xl">
                  {homeScore}
                  <span className="px-2 text-ink/25">:</span>
                  {awayScore}
                </p>
                <div className="mt-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
                  <p className="font-display text-3xl leading-none text-ink">{match.home}</p>
                  <p className="font-display text-3xl leading-tight text-ink sm:text-right">
                    {match.away.replace(/-/g, "\u2011")}
                  </p>
                </div>
                <p className="mt-8 max-w-lg text-sm leading-relaxed text-ink/65">{match.note[lang]}</p>
              </article>
            );
          })}

          <article className="flex min-h-64 flex-col justify-between rounded-3xl border border-dashed border-gold/40 bg-carrot-soft p-6 md:p-8">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] text-gold uppercase">AFFA</p>
              <h3 className="mt-4 font-display text-3xl text-ink">{t.matches.upcomingTitle}</h3>
              <p className="mt-3 max-w-sm text-ink/60">{t.matches.upcomingText}</p>
            </div>
            <p className="mt-8 font-display text-5xl text-ink/15">+:</p>
          </article>
        </div>
      </div>
    </section>
  );
}
