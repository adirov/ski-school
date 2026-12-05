import "@fontsource-variable/montserrat/wght.css";
import "@fontsource-variable/montserrat/wght-italic.css";
import "@fontsource-variable/inter/wght.css";
import "../site.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, publishedLocales, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { Header } from "@/school/components/Header";
import { Footer } from "@/school/components/Footer";
import { Analytics } from "@/components/Analytics";
import { SITE_URL } from "@/lib/env";
import { routesFor } from "@/lib/routes";
import { getArticles, getPage, getPriceGroups, site, t } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return publishedLocales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.brand.name, template: `%s | ${site.brand.name}` },
  applicationName: site.brand.name,
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#000000", width: "device-width", initialScale: 1 };

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  if (!isLocale(l)) notFound();
  const locale = l as Locale;
  const d = getDict(locale);
  const lang = locale === "en" ? "en" : "ru";
  const pathsByLocale = Object.fromEntries(publishedLocales.map((x) => [x, routesFor(x).map((r) => r.path)]));
  const p = `/${locale}`;
  const pages = [
    { href: `${p}/tours/`, label: d.nav.tours },
    ...(getPriceGroups(locale).length ? [{ href: `${p}/prices/`, label: d.prices.nav }] : []),
    ...(getArticles(locale).length ? [{ href: `${p}/guides/`, label: d.nav.guides }] : []),
    ...(getPage("about", locale) ? [{ href: `${p}/about/`, label: d.nav.about }] : []),
    ...(site.team.length ? [{ href: `${p}/team/`, label: d.nav.team }] : []),
    { href: `${p}/faq/`, label: d.nav.faq },
    { href: `${p}/contact/`, label: d.nav.contact },
  ];
  const transfer = site.partner ? t(site.partner.links.transfer, locale) : undefined;
  const legal = [
    { href: `${p}/booking-terms/`, label: d.footer.terms },
    { href: `${p}/privacy/`, label: d.footer.privacy },
    ...(transfer ? [{ href: transfer, label: d.partner.footer, external: true }] : []),
  ];
  return (
    <html lang={LOCALES[locale].htmlLang} suppressHydrationWarning>
      <body>
        <a className="skip" href="#main">
          {d.skip}
        </a>
        <Header lang={lang} links={pages} pathsByLocale={pathsByLocale} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer lang={lang} pages={pages} legal={legal} pathsByLocale={pathsByLocale} />
        <Analytics text={d.consent.text} accept={d.consent.accept} decline={d.consent.decline} />
      </body>
    </html>
  );
}
