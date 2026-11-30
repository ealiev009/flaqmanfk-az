import type { AgeId, Lang } from "@/lib/site";

export type { Lang };

type AgeCopy = Record<AgeId, { range: string; text: string }>;

export type Dictionary = {
  metaTitle: string;
  nav: { href: string; label: string }[];
  headerCta: string;
  headerCtaShort: string;
  menuOpen: string;
  menuClose: string;
  logoAlt: string;
  hero: {
    kicker: string;
    titleAccent: string;
    subtitle: string;
    whatsapp: string;
    program: string;
    waMessage: string;
  };
  pillars: { title: string; text: string }[];
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    cards: { title: string; text: string }[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    lead: string;
    teamAlt: string;
    actionAlt: string;
    huddleAlt: string;
    playerAlt: string;
    more: string;
  };
  groups: {
    eyebrow: string;
    title: string;
    lead: string;
    focus: string;
    enroll: string;
    schedule: string;
    ages: AgeCopy;
  };
  matches: {
    eyebrow: string;
    title: string;
    lead: string;
    instagram: string;
    summary: {
      league: string;
      season: string;
      games: string;
      wins: string;
      goals: string;
    };
    upcomingTitle: string;
    upcomingText: string;
  };
  leadership: {
    eyebrow: string;
    title: string;
    lead: string;
  };
  form: {
    eyebrow: string;
    title: string;
    lead: string;
    name: string;
    namePlaceholder: string;
    age: string;
    agePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    submit: string;
    note: string;
    errors: { name: string; age: string; phone: string };
    message: string;
  };
  contacts: {
    eyebrow: string;
    title: string;
    lead: string;
    phone: string;
    email: string;
    addressLabel: string;
    address: string;
    whatsapp: string;
    call: string;
    google: string;
    waze: string;
    mapTitle: string;
  };
  footer: {
    rights: string;
    tagline: string;
  };
};

function bundle(az: Dictionary, ru: Dictionary, en: Dictionary): Record<Lang, Dictionary> {
  return { az, ru, en };
}

export const dictionary = bundle(
  {
    metaTitle: "Flaqman Futbol Klubu | Uşaq Futbol Akademiyası Bakı",
    nav: [
      { href: "#about", label: "Haqqımızda" },
      { href: "#team", label: "Komanda" },
      { href: "#groups", label: "Yaş qrupları" },
      { href: "#tournaments", label: "AFFA turnirləri" },
      { href: "#leadership", label: "Rəhbərlik" },
      { href: "#contacts", label: "Əlaqə" },
    ],
    headerCta: "Sınaq məşqinə yazıl",
    headerCtaShort: "Sınaq",
    menuOpen: "Menyunu aç",
    menuClose: "Menyunu bağla",
    logoAlt: "Flaqman Futbol Klubu loqosu",
    hero: {
      kicker: "Uşaq futbol akademiyası · Bakı",
      titleAccent: "Gələcəyin peşəkar futbolçularını yetişdiririk",
      subtitle:
        "Müasir təlim metodları, UEFA lisenziyalı məşqçilər və AFFA turnirlərində rəsmi iştirak. Bakı, Özbəkistan küçəsi 1.",
      whatsapp: "WhatsApp ilə yazıl",
      program: "Proqrama bax",
      waMessage: "Salam! Flaqman Futbol Klubunda sınaq məşqinə yazılmaq istəyirəm.",
    },
    pillars: [
      {
        title: "İnkişaf • İntizam • Uğur",
        text: "Hər məşq xarakter, dəqiqlik və oyuna məhəbbət formalaşdırır.",
      },
      {
        title: "UEFA A lisenziyalı məşqçilər",
        text: "Hazırlıq beynəlxalq standartlara uyğun qurulur.",
      },
      {
        title: "AFFA rəsmi liqalarında iştirak",
        text: "Uşaqlar rəsmi yarışlarda real oyun təcrübəsi qazanır.",
      },
    ],
    about: {
      eyebrow: "Klub",
      title: "Bakıda peşəkar yola aparan uşaq akademiyası",
      lead: "Flaqman Futbol Klubu 5–13 yaşlı uşaqlar üçün futbol akademiyasıdır.",
      body: "Müasir təlim metodları, UEFA lisenziyalı məşqçilər və AFFA turnirlərində rəsmi iştirak burada bir sistemin hissələridir. Məqsəd uşağa topa məhəbbət, intizam və yaşına uyğun peşəkar vərdişlər verməkdir.",
      cards: [
        { title: "Ünvan", text: "Bakı, Özbəkistan küçəsi 1" },
        { title: "Yaşlar", text: "U-7, U-9, U-11 və U-13 qrupları" },
        { title: "Sınaq məşqi", text: "WhatsApp ilə bir neçə dəqiqəyə yazılın" },
      ],
    },
    gallery: {
      eyebrow: "Komanda",
      title: "Meydanda Flaqman",
      lead: "Ümumi komanda kadri və hər oyunçunun ayrıca anları.",
      teamAlt: "Flaqman FK uşaq komandasının ümumi şəkli",
      actionAlt: "Flaqman FK məşqində oyun anı",
      huddleAlt: "Flaqman FK oyunçuları meydanda dairədə",
      playerAlt: "Flaqman FK-nın gənc futbolçusu",
      more: "Bütün şəkillərə bax",
    },
    groups: {
      eyebrow: "Proqram",
      title: "Yaş qrupları",
      lead: "Hər mərhələnin öz məqsədi var — topa ilk toxunuşdan rəsmi turnirə qədər.",
      focus: "Fokus",
      enroll: "Uşağı yazdır",
      schedule: "Məşq günləri və saatları qrup üzrə fərqlənir və sınaq məşqində dəqiqləşdirilir.",
      ages: {
        "5-7": {
          range: "5–7 yaş",
          text: "Əsas koordinasiya, topa məhəbbət, oyun təfəkkürü",
        },
        "8-9": {
          range: "8–9 yaş",
          text: "Topa sahiblik texnikası, driblinq və komanda qarşılıqlı əlaqəsi",
        },
        "10-11": {
          range: "10–11 yaş",
          text: "Taktika, fiziki hazırlıq, AFFA U-11 Liqasında iştirak",
        },
        "12-13": {
          range: "12–13 yaş",
          text: "Peşəkar hazırlıq, oyun intizamı və turnirlər",
        },
      },
    },
    matches: {
      eyebrow: "Nəticələr",
      title: "AFFA Turnirləri və Nəticələrimiz",
      lead: "Rəsmi liqa oyunları. Yeni hesablar elan olunduqca bu bölməyə əlavə olunur.",
      instagram: "Instagram-da izləyin",
      summary: {
        league: "AFFA U-11 Liqası",
        season: "2026/27",
        games: "oyun",
        wins: "qələbə",
        goals: "vurulan/buraxılan",
      },
      upcomingTitle: "Növbəti nəticə",
      upcomingText: "Yeni rəsmi oyunlar bu siyahıya əlavə olunur.",
    },
    leadership: {
      eyebrow: "Heyət",
      title: "Rəhbərlik və məşqçi ştatı",
      lead: "Strategiya, koordinasiya və gündəlik məşq bir komandanın əlindədir.",
    },
    form: {
      eyebrow: "Qeydiyyat",
      title: "Sınaq məşqinə yazılın",
      lead: "Formanı doldurun — müraciət dərhal klubun WhatsApp nömrəsində açılacaq.",
      name: "Valideynin adı",
      namePlaceholder: "Ad və soyad",
      age: "Uşağın yaşı",
      agePlaceholder: "Yaş qrupunu seçin",
      phone: "Telefon",
      phonePlaceholder: "+994 50 000 00 00",
      submit: "Müraciəti göndər",
      note: "Düymə WhatsApp söhbətini açır və hazır mesajı klubun menecerinə göndərməyə imkan verir. Məlumat saytda saxlanılmır.",
      errors: {
        name: "Valideynin adını yazın",
        age: "Uşağın yaş qrupunu seçin",
        phone: "Əlaqə nömrəsini yazın",
      },
      message:
        "Salam! Flaqman Futbol Klubunda sınaq məşqinə yazılmaq istəyirəm.\nValideyn: {name}\nUşağın yaşı: {age}\nTelefon: {phone}",
    },
    contacts: {
      eyebrow: "Əlaqə",
      title: "Bakı, Özbəkistan küçəsi 1",
      lead: "Zəng edin, yazın və ya birbaşa akademiyaya gəlin.",
      phone: "Telefon",
      email: "Email",
      addressLabel: "Ünvan",
      address: "Bakı, Azərbaycan, Özbəkistan küçəsi 1",
      whatsapp: "WhatsApp",
      call: "Zəng et",
      google: "Google Maps-də marşrut",
      waze: "Waze-də marşrut",
      mapTitle: "Flaqman Futbol Klubu xəritədə: Bakı, Özbəkistan küçəsi 1",
    },
    footer: {
      rights: "Flaqman Futbol Klubu. Bütün hüquqlar qorunur.",
      tagline: "Uşaq futbol akademiyası · Bakı",
    },
  },
  {
    metaTitle: "Flaqman Futbol Klubu | Детская футбольная академия Баку",
    nav: [
      { href: "#about", label: "О клубе" },
      { href: "#team", label: "Команда" },
      { href: "#groups", label: "Возрастные группы" },
      { href: "#tournaments", label: "Турниры AFFA" },
      { href: "#leadership", label: "Руководство" },
      { href: "#contacts", label: "Контакты" },
    ],
    headerCta: "Пробная тренировка",
    headerCtaShort: "Запись",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    logoAlt: "Логотип Flaqman Futbol Klubu",
    hero: {
      kicker: "Детская футбольная академия · Баку",
      titleAccent: "Воспитываем профессиональных футболистов будущего",
      subtitle:
        "Современные методики подготовки, тренеры с лицензией UEFA и официальное участие в турнирах AFFA. Баку, улица Узбекистан, 1.",
      whatsapp: "Записаться в WhatsApp",
      program: "Смотреть программу",
      waMessage: "Здравствуйте! Хочу записать ребёнка на пробную тренировку в Flaqman Futbol Klubu.",
    },
    pillars: [
      {
        title: "Развитие • Дисциплина • Успех",
        text: "Каждая тренировка формирует характер, точность и любовь к игре.",
      },
      {
        title: "Тренеры с лицензией UEFA A",
        text: "Подготовка выстроена по международным стандартам.",
      },
      {
        title: "Участие в официальных лигах AFFA",
        text: "Дети получают реальный соревновательный опыт.",
      },
    ],
    about: {
      eyebrow: "Клуб",
      title: "Детская академия в Баку на пути в профессиональный футбол",
      lead: "Flaqman Futbol Klubu — футбольная академия для детей 5–13 лет.",
      body: "Современные методики, тренеры с лицензией UEFA и официальные турниры AFFA здесь складываются в одну систему. Задача академии — дать ребёнку любовь к мячу, дисциплину и профессиональные навыки по возрасту.",
      cards: [
        { title: "Адрес", text: "Баку, улица Узбекистан, 1" },
        { title: "Возраст", text: "Группы U-7, U-9, U-11 и U-13" },
        { title: "Пробная тренировка", text: "Запись в WhatsApp за пару минут" },
      ],
    },
    gallery: {
      eyebrow: "Команда",
      title: "Flaqman на поле",
      lead: "Общий кадр команды и отдельные моменты каждого игрока.",
      teamAlt: "Общее фото детской команды Flaqman FK",
      actionAlt: "Игровой момент на тренировке Flaqman FK",
      huddleAlt: "Игроки Flaqman FK в круге на поле",
      playerAlt: "Юный футболист Flaqman FK",
      more: "Смотреть все фото",
    },
    groups: {
      eyebrow: "Программа",
      title: "Возрастные группы",
      lead: "У каждого этапа своя цель — от первого касания мяча до официального турнира.",
      focus: "Фокус",
      enroll: "Записать ребёнка",
      schedule: "Дни и часы тренировок зависят от группы и уточняются на пробном занятии.",
      ages: {
        "5-7": {
          range: "5–7 лет",
          text: "Базовая координация, любовь к мячу, игровое мышление",
        },
        "8-9": {
          range: "8–9 лет",
          text: "Техника владения мячом, дриблинг и командное взаимодействие",
        },
        "10-11": {
          range: "10–11 лет",
          text: "Тактика, физическая подготовка, участие в Лиге AFFA U-11",
        },
        "12-13": {
          range: "12–13 лет",
          text: "Профессиональная подготовка, игровая дисциплина и турниры",
        },
      },
    },
    matches: {
      eyebrow: "Результаты",
      title: "Турниры AFFA и наши результаты",
      lead: "Официальные матчи лиги. Новые счета появляются в этом блоке по мере публикации.",
      instagram: "Мы в Instagram",
      summary: {
        league: "Лига AFFA U-11",
        season: "2026/27",
        games: "игр",
        wins: "побед",
        goals: "забито/пропущено",
      },
      upcomingTitle: "Следующий результат",
      upcomingText: "Новые официальные матчи добавляются в этот список.",
    },
    leadership: {
      eyebrow: "Команда",
      title: "Руководство и тренерский штаб",
      lead: "Стратегия, координация и ежедневные тренировки — в руках одной команды.",
    },
    form: {
      eyebrow: "Запись",
      title: "Запись на пробную тренировку",
      lead: "Заполните форму — заявка сразу откроется в WhatsApp клуба.",
      name: "Имя родителя",
      namePlaceholder: "Имя и фамилия",
      age: "Возраст ребёнка",
      agePlaceholder: "Выберите возраст",
      phone: "Телефон",
      phonePlaceholder: "+994 50 000 00 00",
      submit: "Отправить заявку",
      note: "Кнопка откроет WhatsApp с готовым текстом заявки для менеджера клуба. Данные на сайте не сохраняются.",
      errors: {
        name: "Укажите имя родителя",
        age: "Выберите возраст ребёнка",
        phone: "Укажите телефон",
      },
      message:
        "Здравствуйте! Хочу записать ребёнка на пробную тренировку в Flaqman Futbol Klubu.\nРодитель: {name}\nВозраст ребёнка: {age}\nТелефон: {phone}",
    },
    contacts: {
      eyebrow: "Контакты",
      title: "Баку, улица Узбекистан, 1",
      lead: "Позвоните, напишите или приезжайте в академию.",
      phone: "Телефон",
      email: "Email",
      addressLabel: "Адрес",
      address: "Баку, Азербайджан, улица Узбекистан, 1",
      whatsapp: "WhatsApp",
      call: "Позвонить",
      google: "Маршрут в Google Maps",
      waze: "Маршрут в Waze",
      mapTitle: "Flaqman Futbol Klubu на карте: Баку, улица Узбекистан, 1",
    },
    footer: {
      rights: "Flaqman Futbol Klubu. Все права защищены.",
      tagline: "Детская футбольная академия · Баку",
    },
  },
  {
    metaTitle: "Flaqman Futbol Klubu | Youth Football Academy Baku",
    nav: [
      { href: "#about", label: "About" },
      { href: "#team", label: "Team" },
      { href: "#groups", label: "Age groups" },
      { href: "#tournaments", label: "AFFA tournaments" },
      { href: "#leadership", label: "Leadership" },
      { href: "#contacts", label: "Contact" },
    ],
    headerCta: "Free Trial",
    headerCtaShort: "Trial",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    logoAlt: "Flaqman Futbol Klubu logo",
    hero: {
      kicker: "Youth football academy · Baku",
      titleAccent: "Developing the professional footballers of tomorrow",
      subtitle:
        "Modern training methods, UEFA-licensed coaches and official participation in AFFA tournaments. Baku, 1 Uzbekistan Street.",
      whatsapp: "Join via WhatsApp",
      program: "View the programme",
      waMessage: "Hello! I would like to sign up for a trial session at Flaqman Futbol Klubu.",
    },
    pillars: [
      {
        title: "Development • Discipline • Success",
        text: "Every session builds character, precision and a love of the game.",
      },
      {
        title: "UEFA A licensed coaches",
        text: "Training is built to international standards.",
      },
      {
        title: "Official AFFA league participation",
        text: "Players gain real competitive experience.",
      },
    ],
    about: {
      eyebrow: "The club",
      title: "A Baku academy on the path to professional football",
      lead: "Flaqman Futbol Klubu is a football academy for children aged 5–13.",
      body: "Modern methods, UEFA-licensed coaches and official AFFA tournaments work here as one system. The aim is to give each child a love of the ball, discipline and professional habits suited to their age.",
      cards: [
        { title: "Address", text: "Baku, 1 Uzbekistan Street" },
        { title: "Ages", text: "U-7, U-9, U-11 and U-13 groups" },
        { title: "Free trial", text: "Book on WhatsApp in a couple of minutes" },
      ],
    },
    gallery: {
      eyebrow: "Team",
      title: "Flaqman on the pitch",
      lead: "The full squad, plus a frame of every player.",
      teamAlt: "Flaqman FK youth team photo",
      actionAlt: "A moment of play at Flaqman FK",
      huddleAlt: "Flaqman FK players in a huddle",
      playerAlt: "A young Flaqman FK player",
      more: "Show all photos",
    },
    groups: {
      eyebrow: "Programme",
      title: "Age groups",
      lead: "Each stage has a clear purpose, from the first touch to an official tournament.",
      focus: "Focus",
      enroll: "Enroll a child",
      schedule: "Training days and times vary by group and are confirmed at the trial session.",
      ages: {
        "5-7": {
          range: "Ages 5–7",
          text: "Foundational coordination, love of the ball, game intelligence",
        },
        "8-9": {
          range: "Ages 8–9",
          text: "Ball mastery, dribbling and team play",
        },
        "10-11": {
          range: "Ages 10–11",
          text: "Tactics, physical preparation and the AFFA U-11 League",
        },
        "12-13": {
          range: "Ages 12–13",
          text: "Professional preparation, match discipline and tournaments",
        },
      },
    },
    matches: {
      eyebrow: "Results",
      title: "AFFA tournaments and our results",
      lead: "Official league matches. New scores are added to this section as they are published.",
      instagram: "Follow on Instagram",
      summary: {
        league: "AFFA U-11 League",
        season: "2026/27",
        games: "matches",
        wins: "wins",
        goals: "goals for/against",
      },
      upcomingTitle: "Next result",
      upcomingText: "New official matches are added to this list.",
    },
    leadership: {
      eyebrow: "People",
      title: "Leadership and coaching staff",
      lead: "Strategy, coordination and daily training sit with one staff.",
    },
    form: {
      eyebrow: "Booking",
      title: "Book a free trial",
      lead: "Fill in the form and the application opens instantly in the club’s WhatsApp.",
      name: "Parent’s name",
      namePlaceholder: "First and last name",
      age: "Child’s age",
      agePlaceholder: "Select an age group",
      phone: "Phone",
      phonePlaceholder: "+994 50 000 00 00",
      submit: "Send application",
      note: "The button opens WhatsApp with a ready-to-send message for the club manager. Nothing is stored on the website.",
      errors: {
        name: "Enter the parent’s name",
        age: "Select the child’s age group",
        phone: "Enter a phone number",
      },
      message:
        "Hello! I would like to book a trial session at Flaqman Futbol Klubu.\nParent: {name}\nChild's age: {age}\nPhone: {phone}",
    },
    contacts: {
      eyebrow: "Contact",
      title: "Baku, 1 Uzbekistan Street",
      lead: "Call, message or come to the academy.",
      phone: "Phone",
      email: "Email",
      addressLabel: "Address",
      address: "Baku, Azerbaijan, 1 Uzbekistan Street",
      whatsapp: "WhatsApp",
      call: "Call",
      google: "Directions in Google Maps",
      waze: "Directions in Waze",
      mapTitle: "Flaqman Futbol Klubu on the map: Baku, 1 Uzbekistan Street",
    },
    footer: {
      rights: "Flaqman Futbol Klubu. All rights reserved.",
      tagline: "Youth football academy · Baku",
    },
  },
);
