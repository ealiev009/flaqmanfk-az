export const PHONE_E164 = "994551009000";
export const PHONE_DISPLAY = "+994 55 100 90 00";
export const PHONE_TEL = "+994551009000";
export const EMAIL = "info@flaqmanfk.az";
export const SITE_URL = "https://flaqmanfk.az";

/** Replace with the club's real Instagram profile if the handle differs. */
export const INSTAGRAM_URL = "https://www.instagram.com/flaqmanfk/";

export const ADDRESS_QUERY = "Özbəkistan küçəsi 1, Bakı, Azərbaycan";

export const ageGroups = [
  { id: "5-7", code: "U-7" },
  { id: "8-9", code: "U-9" },
  { id: "10-11", code: "U-11" },
  { id: "12-13", code: "U-13" },
] as const;

export type AgeId = (typeof ageGroups)[number]["id"];

export type Lang = "az" | "ru" | "en";

const league = {
  az: "AFFA U-11 Liqası",
  ru: "Лига AFFA U-11",
  en: "AFFA U-11 League",
} as const;

const win = {
  az: "Qələbə",
  ru: "Победа",
  en: "Win",
} as const;

function matchNote(away: string, score: string) {
  return {
    az: `Flaqman FK rəsmi liqa oyununda ${away} üzərində ${score} hesabı ilə qalib gəlib.`,
    ru: `Flaqman FK одержал победу над ${away} со счётом ${score} в официальном матче лиги.`,
    en: `Flaqman FK beat ${away} ${score} in an official league match.`,
  } as const;
}

/**
 * Official results, first game of the season through the latest.
 * Append a new match at the end of this list.
 */
export const matches = [
  {
    id: "affa-u11-enjoy-united",
    home: "Flaqman FK",
    away: "Enjoy United U-11",
    score: "20:0",
    competition: league,
    result: win,
    note: matchNote("Enjoy United U-11", "20:0"),
  },
  {
    id: "affa-u11-liman",
    home: "Flaqman FK",
    away: "Liman UFK U-11",
    score: "23:1",
    competition: league,
    result: win,
    note: matchNote("Liman UFK U-11", "23:1"),
  },
  {
    id: "affa-u11-xan-lenkeran",
    home: "Flaqman FK",
    away: "Xan Lənkəran U-11",
    score: "14:0",
    competition: league,
    result: win,
    note: matchNote("Xan Lənkəran U-11", "14:0"),
  },
  {
    id: "affa-u11-legend",
    home: "Flaqman FK",
    away: "Legend FC",
    score: "27:0",
    competition: league,
    result: win,
    note: matchNote("Legend FC", "27:0"),
  },
  {
    id: "affa-u11-baki-kendleri",
    home: "Flaqman FK",
    away: "Bakı Kəndləri",
    score: "15:2",
    competition: league,
    result: win,
    note: matchNote("Bakı Kəndləri", "15:2"),
  },
  {
    id: "affa-u11-modern",
    home: "Flaqman FK",
    away: "Modern Football Academy",
    score: "8:1",
    competition: league,
    result: win,
    note: matchNote("Modern Football Academy", "8:1"),
  },
  {
    id: "affa-u11-ayel",
    home: "Flaqman FK",
    away: "AYEL",
    score: "13:1",
    competition: league,
    result: win,
    note: matchNote("AYEL", "13:1"),
  },
] as const;

export const staff = [
  {
    id: "emil",
    image: "/images/emil.jpg",
    initials: "EƏ",
    name: "Emil Əliyev",
    role: {
      az: "Klub Rəhbəri / Təsisçi və Prezident",
      ru: "Руководитель клуба / Основатель и президент",
      en: "Club Leader / Founder and President",
    },
    bio: {
      az: "Klubun inkişaf strategiyasına, beynəlxalq əməkdaşlığa və peşəkar futbolçuların hazırlığı layihələrinə rəhbərlik edir.",
      ru: "Руководит стратегией развития клуба, международным сотрудничеством и проектами подготовки профессиональных футболистов.",
      en: "Leads the club’s development strategy, international cooperation and programmes that prepare professional footballers.",
    },
    alt: {
      az: "Emil Əliyev — Flaqman Futbol Klubunun rəhbəri, təsisçisi və prezidenti",
      ru: "Эмиль Алиев — руководитель, основатель и президент Flaqman Futbol Klubu",
      en: "Emil Aliyev, club leader, founder and president of Flaqman Futbol Klubu",
    },
  },
  {
    id: "islam",
    image: "/images/islam.jpg",
    initials: "İK",
    name: "İslam Kərimov",
    role: {
      az: "Baş koordinator",
      ru: "Главный координатор",
      en: "Head Coordinator",
    },
    bio: {
      az: "Əməkdar məşqçi, UEFA A lisenziyalı mütəxəssis. 35 ildən artıq təcrübəsi ilə yüzlərlə gənc futbolçu hazırlayıb.",
      ru: "Заслуженный тренер, специалист с лицензией UEFA A и более чем 35-летним опытом подготовки сотен молодых футболистов.",
      en: "Honoured coach and UEFA A licensed specialist, with more than 35 years of experience developing hundreds of young footballers.",
    },
    alt: {
      az: "İslam Kərimov — Flaqman Futbol Klubunun baş koordinatoru, UEFA A lisenziyalı əməkdar məşqçi",
      ru: "Ислам Керимов — главный координатор Flaqman Futbol Klubu, заслуженный тренер с лицензией UEFA A",
      en: "Islam Karimov, head coordinator of Flaqman Futbol Klubu and honoured UEFA A licensed coach",
    },
  },
  {
    id: "huseyn",
    image: "/images/huseyn.jpg",
    initials: "HY",
    name: "Hüseyn Yusublu",
    role: {
      az: "Baş məşqçi",
      ru: "Главный тренер",
      en: "Head Coach",
    },
    bio: {
      az: "Uşaq və yeniyetmə qruplarının gündəlik məşqlərinə rəhbərlik edir.",
      ru: "Руководит ежедневными тренировками детских и юношеских групп.",
      en: "Leads the daily training of the youth age groups.",
    },
    alt: {
      az: "Hüseyn Yusublu — Flaqman Futbol Klubunun baş məşqçisi",
      ru: "Гусейн Юсублу — главный тренер Flaqman Futbol Klubu",
      en: "Huseyn Yusublu, head coach of Flaqman Futbol Klubu",
    },
  },
] as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(message)}`;
}

export function mapsEmbed(hl: Lang) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS_QUERY)}&z=16&hl=${hl}&output=embed`;
}

export function googleDirectionsUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS_QUERY)}`;
}

export function wazeUrl() {
  return `https://waze.com/ul?q=${encodeURIComponent(ADDRESS_QUERY)}&navigate=yes`;
}
