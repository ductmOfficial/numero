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
  notFound: {
    title: "Page not found",
    body: "This page does not exist or has moved.",
    back: "Back to the home page",
  },
};
