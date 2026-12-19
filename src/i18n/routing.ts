import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  pathnames: {
    "/": "/",
    "/histoire": {
      fr: "/histoire",
      en: "/history",
    },
    "/club": {
      fr: "/association",
      en: "/the-association",
    },
    "/planeurs": {
      fr: "/planeurs",
      en: "/gliders",
    },
    "/adherer": {
      fr: "/adherer",
      en: "/join",
    },
    "/decouvrir": {
      fr: "/decouvrir",
      en: "/discover",
    },
    "/actualites": {
      fr: "/actualites",
      en: "/news",
    },
    "/actualites/[slug]": {
      fr: "/actualites/[slug]",
      en: "/news/[slug]",
    },
    "/recits": {
      fr: "/recits",
      en: "/flight-stories",
    },
    "/recits/[slug]": {
      fr: "/recits/[slug]",
      en: "/flight-stories/[slug]",
    },
    "/galerie": {
      fr: "/galerie",
      en: "/gallery",
    },
    "/webcam": "/webcam",
    "/liens": {
      fr: "/liens",
      en: "/links",
    },
    "/tarifs": {
      fr: "/tarifs",
      en: "/prices",
    },
    "/contact": "/contact",
    "/mentions-legales": {
      fr: "/mentions-legales",
      en: "/legal-notice",
    },
  },
});

export type Pathnames = keyof typeof routing.pathnames;
export type Locale = (typeof routing.locales)[number];
