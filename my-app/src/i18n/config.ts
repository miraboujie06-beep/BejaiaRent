import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";

// Liste des locales supportées
export const locales = ["fr", "ar"] as const;
export type Locale = (typeof locales)[number];

// Locale par défaut
export const defaultLocale: Locale = "fr";

// Vérifier si la locale est valide
export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

// Direction du texte (LTR ou RTL)
export function getLocaleDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

// Charger les messages de traduction
export default getRequestConfig(async ({ locale }) => {
  if (!isValidLocale(locale)) notFound();

  return {
    messages: (await import(`./messages/${locale}.json`)).default,
    timeZone: "Africa/Algiers",
    now: new Date(),
  };
});
