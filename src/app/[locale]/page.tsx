import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { getArticles, site, t } from "@/lib/content";
import { buildMetadata, organizationLd, websiteLd } from "@/lib/seo";
import { availableLocales } from "@/lib/routes";
import { Pic } from "@/components/Pic";
import { JsonLd } from "@/components/JsonLd";
import { SchoolHome } from "@/school/SchoolHome";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P) {
  const locale = (await params).locale as Locale;
  const d = getDict(locale);
  return buildMetadata({
    locale,
    path: "/",
    title: d.home.seoTitle,
    description: d.home.seoDescription,
    available: availableLocales("/"),
    image: "snowboard-instructor-carving",
  });
}

/** Заставка показывается один раз за визит и не показывается при «меньше движения»: решаем до первой отрисовки. */
const INTRO_GATE = `try{if(sessionStorage.getItem('intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.dataset.intro='skip'}catch(e){}`;

export default async function Home({ params }: P) {
  const locale = (await params).locale as Locale;
  const d = getDict(locale);
  const H = d.home;
  const P = d.partner;
  const articles = getArticles(locale).slice(0, 3);
  const transfer = site.partner ? t(site.partner.links.transfer, locale) : undefined;
  const tours = site.partner ? t(site.partner.links.tours, locale) : undefined;

  return (
    <div className="home">
      <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
      <JsonLd data={[organizationLd(locale), websiteLd(locale)]} />
      <SchoolHome lang={locale === "en" ? "en" : "ru"}>
        {articles.length > 0 && (
          <section aria-labelledby="guides-h" className="relative px-4 py-20 lg:px-10 lg:py-28">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
              <h2 id="guides-h" className="display text-[clamp(2.25rem,5.4vw,5rem)]">
                {H.guidesTitle}
              </h2>
              <Link href={`/${locale}/guides/`} className="rounded-full border border-line px-5 py-3 text-sm font-semibold hover:border-snow">
                {d.cta.all} →
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {articles.map((a) => (
                <article key={a.slug} className="group relative overflow-hidden rounded-3xl border border-line bg-coal">
                  <div className="aspect-[4/3] overflow-hidden">
                    <Pic id={a.cover} locale={locale} sizes="(max-width: 768px) 100vw, 33vw" decorative className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold leading-snug">
                      <Link href={`/${locale}/guides/${a.slug}/`} className="after:absolute after:inset-0 hover:text-sun">
                        {a.title}
                      </Link>
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm text-mute">{a.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
        {site.partner && (
          <aside aria-labelledby="partner-h" className="px-4 pb-12 lg:px-10">
            <div className="grid gap-6 rounded-3xl border border-line p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <p className="eyebrow mb-4 text-mute">{P.label}</p>
                <h2 id="partner-h" className="text-2xl font-extrabold leading-tight sm:text-3xl">
                  {P.title}
                </h2>
                <p className="mt-4 max-w-2xl text-mute">{P.text}</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                {transfer && (
                  <a href={transfer} target="_blank" rel="noopener" data-track="partner_click" data-track-item="transfer" className="rounded-full bg-ice px-6 py-3 text-sm font-bold text-black hover:brightness-110">
                    {P.transfer}
                  </a>
                )}
                {tours && (
                  <a href={tours} target="_blank" rel="noopener" data-track="partner_click" data-track-item="tours" className="rounded-full border border-line px-6 py-3 text-sm font-semibold hover:border-snow">
                    {P.tours}
                  </a>
                )}
              </div>
            </div>
          </aside>
        )}
      </SchoolHome>
    </div>
  );
}
