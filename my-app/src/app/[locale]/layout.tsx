import { notFound } from "next/navigation";
import { getMessages, getLocaleDirection, isValidLocale } from "@/i18n/config";
import { NextIntlClientProvider } from "next-intl";

// ============================================
// Layout pour les routes localisées
// ============================================

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: LocaleLayoutProps) {
  // Vérifier que la locale est valide
  if (!isValidLocale(locale)) {
    notFound();
  }

  const messages = await getMessages();
  const direction = getLocaleDirection(locale);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div dir={direction}>{children}</div>
    </NextIntlClientProvider>
  );
}
