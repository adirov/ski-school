import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { amount, factVisible, fmtPrice, getPriceGroups, hoursLabel, places, site, t } from "@/lib/content";
import { STATIC_EXPORT } from "@/lib/env";
import { deliveryConfigured, isDryRun } from "@/lib/lead-server";
import { offerOptions } from "@/lib/offers";
import { LeadForm } from "./LeadForm";
import { WaForm, type WaDefaults } from "./WaForm";

/**
 * The request form is rendered only when the server can actually deliver requests
 * (LEAD_TELEGRAM_* or LEAD_WEBHOOK_URL at build time, or LEAD_DRY_RUN for local testing).
 * Otherwise visitors get the direct phone contact instead of a form that cannot send anything.
 */
export const LEAD_FORM_ENABLED = !STATIC_EXPORT && (deliveryConfigured() || isDryRun());

/** Lesson choices for the WhatsApp form: every priced lesson from content/prices.json, plus the formats priced on request. */
function lessonOptions(locale: Locale, d: ReturnType<typeof getDict>) {
  const priced = getPriceGroups(locale).flatMap((g) =>
    g.items.map((i) => ({
      value: i.key,
      label: `${t(i.name, locale)} · ${hoursLabel(i.hours, locale)} · ${fmtPrice(amount(i, locale), locale)}${i.unit === "person" ? ` ${d.form.perPerson}` : ""}`,
    })),
  );
  return [...priced, { value: "kids", label: d.form.lessonKids }, { value: "offpiste", label: d.form.lessonOffpiste }];
}

/** What the form preselects on a service or tour page (slug from content/services or content/tours). */
function defaultsFor(slug: string | undefined, locale: Locale): WaDefaults | undefined {
  const shymbulak = t(places.find((p) => p.name.en === "Shymbulak")?.name, locale);
  const map: Record<string, WaDefaults> = {
    "ski-lessons": { sport: "ski" },
    "group-courses": { lesson: "group-2h" },
    "kids-training": { lesson: "kids" },
    "off-piste-guiding": { lesson: "offpiste" },
    "shymbulak-snowboard-lessons": { sport: "snowboard", resort: shymbulak },
    "kosmostantsiya-freeride-day": { lesson: "offpiste" },
  };
  return slug ? map[slug] : undefined;
}

export function LeadBlock({ locale, preselect, id, slug }: { locale: Locale; preselect?: string; id?: string; slug?: string }) {
  const d = getDict(locale);
  if (LEAD_FORM_ENABLED) return <LeadForm locale={locale} d={{ form: d.form, levels: d.levels }} offers={offerOptions(locale)} preselect={preselect} id={id} />;
  const phone = site.contacts.phone;
  const person = site.contacts.person;
  const wa = site.contacts.whatsapp;
  if (factVisible(wa) && wa.value)
    return <WaForm d={{ form: d.form, levels: d.levels }} lessons={lessonOptions(locale, d)} resorts={places.map((p) => t(p.name, locale)!)} page={preselect} defaults={defaultsFor(slug, locale)} id={id} privacyHref={`/${locale}/privacy/`} wa={String(wa.value).replace(/\D/g, "")} phone={factVisible(phone) ? { value: String(phone.value), display: String(phone.display) } : null} />;
  const name = factVisible(person) ? (person.value as Record<string, string>)[locale] ?? (person.value as Record<string, string>).ru : null;
  return (
    <div className="offline" id={id}>
      <h3>{d.form.offlineTitle}</h3>
      <p>{d.form.offlineText}</p>
      {factVisible(phone) && (
        <div className="btns">
          <a className="btn btn--accent" href={`tel:${phone.value}`} data-track="phone_click">
            <span>{d.form.call}: <span className="nowrap">{phone.display}</span></span>
          </a>
          {factVisible(wa) && (
            <a className="btn btn--ghost" href={`https://wa.me/${String(wa.value).replace(/\D/g, "")}`} target="_blank" rel="noopener" data-track="whatsapp_click">
              WhatsApp
            </a>
          )}
        </div>
      )}
      {name && <p className="small">{name}</p>}
    </div>
  );
}
