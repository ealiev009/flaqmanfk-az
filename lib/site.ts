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

/**
 * Official results. Add a new match at the top of this list —
 * the tournaments section renders every item automatically.
 */
export const matches = [
  {
    id: "affa-u11-baki-kendleri",
    home: "Flaqman FK",
    away: "Bakı Kəndləri",
    score: "15:2",
    competition: {
      az: "AFFA U-11 Liqası",
      ru: "Лига AFFA U-11",
      en: "AFFA U-11 League",
    },
    result: {
      az: "Qələbə",
      ru: "Победа",
      en: "Win",
    },
    note: {
      az: "Flaqman FK rəsmi liqa oyununda Bakı Kəndləri üzərində 15:2 hesabı ilə qalib gəlib.",
      ru: "Flaqman FK одержал победу над Bakı Kəndləri со счётом 15:2 в официальном матче лиги.",
      en: "Flaqman FK beat Bakı Kəndləri 15:2 in an official league match.",
    },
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
    id: "rasul",
    image: "/images/rasul.jpg",
    initials: "RB",
    name: "Rəsul Babazadə",
    role: {
      az: "Baş məşqçi",
      ru: "Главный тренер",
      en: "Head Coach",
    },
    bio: {
      az: "Keçmiş peşəkar futbolçu, UEFA lisenziyalı məşqçi. Müasir təlim metodikaları və fiziki hazırlıq üzrə mütəxəssisdir.",
      ru: "Бывший профессиональный футболист, тренер с лицензией UEFA. Эксперт по современным методикам и физической подготовке.",
      en: "Former professional footballer and UEFA-licensed coach. An expert in modern methods and physical preparation.",
    },
    alt: {
      az: "Rəsul Babazadə — Flaqman Futbol Klubunun baş məşqçisi, UEFA lisenziyalı məşqçi",
      ru: "Расул Бабазаде — главный тренер Flaqman Futbol Klubu, тренер с лицензией UEFA",
      en: "Rasul Babazade, head coach of Flaqman Futbol Klubu and UEFA-licensed coach",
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
