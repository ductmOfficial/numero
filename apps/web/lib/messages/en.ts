import type { Messages } from "./vi";

export const en: Messages = {
  meta: {
    title: "Numero · Pythagorean numerology",
    description:
      "Enter your full name and birth date to see your numerology numbers and how each one is worked out. Calculated on your device; nothing is stored on a server.",
  },
  header: {
    home: "Numero, home",
    skipToContent: "Skip to main content",
    otherLanguage: "Tiếng Việt",
    otherLanguageLabel: "Đọc bằng tiếng Việt",
    theme: "Theme",
    themes: { system: "System", light: "Light", dark: "Dark" },
  },
  home: {
    title: "Pythagorean numerology",
    lead: "Enter your full name and birth date to see your Life Path, Expression, Soul Urge and other numbers, with how each one is worked out.",
    privacy:
      "Every calculation runs in your browser. Your name and birth date are never sent or stored on a server.",
    disclaimer: "For reference and entertainment only.",
  },
  form: {
    title: "Your details",
    fullName: "Full name",
    fullNameHint: "Your full name as on your birth certificate; accents are optional.",
    birthDate: "Birth date",
    submit: "See my numbers",
    errors: {
      "no-letters": "Enter a name with at least one letter.",
      invalid: "Enter a full birth date: day, month and year.",
      "too-early": "The birth date must be 1 January 1900 or later.",
      "in-future": "The birth date cannot be after today.",
    },
  },
  report: {
    metaTitle: "Your numbers",
    title: "Your numbers",
    loading: "Working it out…",
    empty: {
      title: "Nothing entered yet",
      body: "Enter your full name and birth date to see your numbers. They are kept in this browser tab only and are gone when you close it.",
      action: "Enter your details",
    },
    edit: "Edit details",
    core: "Core numbers",
    cycles: "Personal year and month",
    cyclesNote: "The personal year follows the calendar year and changes on 1 January.",
    working: "Working",
    missing: {
      expression: "The name has no letters, so this number cannot be worked out.",
      soulUrge: "The name has no vowels, so this number cannot be worked out.",
      personality: "The name has no consonants, so this number cannot be worked out.",
    },
    chart: {
      title: "Birth chart",
      intro:
        "The digits of your birth date on the grid 3 6 9 / 2 5 8 / 1 4 7. Zeros are not counted.",
      caption: "Birth chart grid",
      cell: "{digit}: {count}",
      times: "{count} times",
      absent: "none",
      missing: "Digits not in the birth date: {digits}.",
      noneMissing: "The birth date has every digit from 1 to 9.",
      full: "Full arrows",
      fullNone: "No arrow is full.",
      empty: "Empty arrows",
      emptyNone: "No arrow is empty.",
    },
    share: {
      title: "Share image",
      intro: "The image shows your five core numbers only: no name, birth date or birth chart.",
      heading: "My numbers",
      footer: "Numero · Pythagorean numerology · for entertainment",
      alt: "Share image: {list}",
      download: "Download image",
      share: "Share",
      fileName: "numero.png",
    },
    disclaimer:
      "For reference and entertainment only; not a substitute for professional advice on health, money or relationships.",
    indicators: {
      lifePath: {
        name: "Life Path",
        intro: "From every digit of your birth date; your general direction.",
      },
      expression: {
        name: "Expression",
        intro: "From every letter of your full name; how you use your abilities.",
      },
      soulUrge: {
        name: "Soul Urge",
        intro: "From the vowels of your full name; what you want deep down.",
      },
      personality: {
        name: "Personality",
        intro: "From the consonants of your full name; the impression you give others.",
      },
      birthday: {
        name: "Birthday",
        intro: "From the day of the month you were born; a talent that stands out.",
      },
      personalYear: {
        name: "Personal Year",
        intro: "From your birth day and month with the current year; the theme of this year.",
      },
      personalMonth: {
        name: "Personal Month",
        intro: "Your personal year plus the current month; the theme of this month.",
      },
    },
  },
  numbers: {
    listTitle: "The 12 numbers",
    listIntro:
      "Each number has one meaning, whether it is your Life Path, Expression or another indicator.",
    heading: "Number {n}",
    metaTitle: "Number {n}: {title}",
    keywords: "Keywords",
    strengths: "Strengths",
    cautions: "Worth watching",
    appearsIn: "{n} can be your",
    master:
      "11, 22 and 33 are master numbers: when a total reaches one of them, it is not reduced further.",
    readMore: "More about {n}",
    calculate: "Work out your numbers",
    share: "Share this page",
    copied: "Link copied.",
    previous: "Previous number",
    next: "Next number",
  },
  about: {
    metaTitle: "About Numero",
    description:
      "How Numero works out Pythagorean numerology numbers, how it treats the letter Y, and where your data goes.",
    title: "About Numero",
    lead: "Numero works out numerology numbers in the Pythagorean tradition and shows every step, so you can check them yourself or compare them with other sources.",
    method: {
      title: "How the numbers are worked out",
      body: [
        "Each letter has a value from 1 to 9: A, J, S are 1; B, K, T are 2; C, L, U are 3; D, M, V are 4; E, N, W are 5; F, O, X are 6; G, P, Y are 7; H, Q, Z are 8; I, R are 9. Accents are dropped and the Vietnamese Đ counts as D.",
        "Numero adds every digit of the birth date (or every letter value of the name), then reduces the total by adding its digits until one digit is left. A total of 11, 22 or 33 is kept: these are the master numbers.",
        "Some sources reduce the day, month and year (or each word of the name) on their own first and add the results. The two ways can disagree: 29 April 1985 gives Life Path 11 when every digit is added and 2 when the parts are reduced first. Numero adds every digit, the way most Vietnamese-language sources do.",
      ],
    },
    y: {
      title: "The letter Y",
      body: "Numero counts Y as a vowel, because in Vietnamese names it sounds like i (Thủy, Duy, Mỹ). Y therefore counts towards Soul Urge, not Personality. Sources that treat Y as a consonant may give different values for these two numbers.",
    },
    year: {
      title: "Personal year and month",
      body: "The personal year follows the calendar year and changes on 1 January, using the date on your device. The personal month is the personal year plus the current month.",
    },
    privacy: {
      title: "Your data",
      body: [
        "Every calculation runs in your browser. Your name and birth date are never sent to a server, never put in a link and never logged.",
        "What you enter is kept in the open browser tab only, so you can reload or switch language, and is gone when you close the tab. The share image shows numbers only, never your name or birth date. Numero uses no tracking cookies and no analytics.",
      ],
    },
    disclaimer: {
      title: "How to read the numbers",
      body: "Numerology is not a science. The text here describes tendencies and habits for you to reflect on, for reference and entertainment. Do not base decisions about health, money, work or relationships on it.",
    },
  },
  footer: {
    about: "About Numero",
    numbers: "The 12 numbers",
    note: "Worked out in your browser. For reference and entertainment.",
  },
  notFound: {
    title: "Page not found",
    body: "This page does not exist or has moved.",
    back: "Back to the home page",
  },
};
