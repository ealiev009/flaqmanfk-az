import { EMAIL, PHONE_TEL, SITE_URL } from "@/lib/site";

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Flaqman Futbol Klubu",
  alternateName: "Flaqman FK",
  url: SITE_URL,
  sport: "Soccer",
  email: EMAIL,
  telephone: PHONE_TEL,
  image: `${SITE_URL}/images/logo.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Özbəkistan küçəsi 1",
    addressLocality: "Bakı",
    addressCountry: "AZ",
  },
  description:
    "Flaqman Futbol Klubu — Bakıda uşaq futbol akademiyası. UEFA lisenziyalı məşqçilər və AFFA turnirlərində rəsmi iştirak.",
  employee: [
    {
      "@type": "Person",
      name: "Emil Əliyev",
      jobTitle: "Klub Rəhbəri / Təsisçi və Prezident",
    },
    {
      "@type": "Person",
      name: "İslam Kərimov",
      jobTitle: "Baş koordinator",
    },
    {
      "@type": "Person",
      name: "Hüseyn Yusublu",
      jobTitle: "Baş məşqçi",
    },
  ],
};
