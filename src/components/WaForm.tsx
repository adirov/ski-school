"use client";
import { useRef, useState } from "react";
import type { Dict } from "@/i18n/dictionaries";
import { track } from "@/lib/track";

type Option = { value: string; label: string };
/** Values the page can preselect (e.g. the ski lessons page picks "ski"). */
export type WaDefaults = { sport?: "ski" | "snowboard"; lesson?: string; resort?: string };
type Props = {
  d: Pick<Dict, "form" | "levels">;
  lessons: Option[];
  resorts: string[];
  /** Title of the page the form sits on: goes into the message for context. */
  page?: string;
  defaults?: WaDefaults;
  id?: string;
  wa: string;
  phone?: { value: string; display: string } | null;
  privacyHref?: string;
};

/** Two-hour daytime lessons run in these slots (school schedule, 05.12.2026). */
const SLOTS = ["9:00–11:00", "11:00–13:00", "13:00–15:00", "15:00–17:00"];
const REQUIRED = ["sport", "resort", "lesson", "date", "time", "name"] as const;
type Req = (typeof REQUIRED)[number];

/**
 * Booking form for hosting without a server: nothing is sent from the site.
 * On submit it opens WhatsApp with a prefilled message; the visitor sends it themselves.
 * It asks everything the school needs to confirm a lesson (ski or snowboard, resort, format and length, date, time slot),
 * so the manager doesn't have to ask follow-up questions. Nothing from the fields goes to analytics.
 */
export function WaForm({ d, lessons, resorts, page, defaults, id = "booking", wa, phone, privacyHref }: Props) {
  const f = d.form;
  const [bad, setBad] = useState<Req[]>([]);
  const formRef = useRef<HTMLFormElement>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) || "").trim();
    const missing = REQUIRED.filter((k) => !get(k));
    setBad(missing);
    if (missing.length) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[name="${missing[0]}"]`)?.focus());
      return;
    }
    const lesson = get("lesson") === "unknown" ? f.lessonUnknown : lessons.find((o) => o.value === get("lesson"))?.label;
    const time = { evening: f.timeEvening, day: f.timeDay, other: f.timeOther }[get("time")] ?? get("time");
    const level = get("level");
    const lines = [
      f.waHello,
      `${f.name}: ${get("name")}`,
      `${f.sport}: ${f.sportOptions[get("sport")]}`,
      `${f.resort}: ${get("resort")}`,
      `${f.lesson}: ${lesson}`,
      `${f.date}: ${get("date")}`,
      `${f.time}: ${time}`,
      `${f.people}: ${get("people") || 1}`,
      level && level !== "unknown" && `${f.level}: ${d.levels[level as "beginner"].name}`,
      get("phone") && `${f.phone}: ${get("phone")}`,
      get("comment") && `${f.comment}: ${get("comment")}`,
      page && `${f.page}: ${page}`,
    ].filter(Boolean);
    track("whatsapp_click", { item: get("lesson") || undefined });
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  };

  const err = (k: Req) =>
    bad.includes(k) ? (
      <p className="form__err" id={`${id}-${k}-err`} role="alert">
        {f.required}
      </p>
    ) : null;
  const aria = (k: Req) => (bad.includes(k) ? { "aria-invalid": true, "aria-describedby": `${id}-${k}-err` } : {});
  const star = <span aria-hidden="true">*</span>;

  return (
    <form className="form" id={id} ref={formRef} onSubmit={onSubmit} noValidate>
      <p className="form__row form__row--full form__hint">
        {f.waIntro}
        {privacyHref && (
          <>
            {" "}
            <a href={privacyHref}>{f.privacy}</a>
          </>
        )}
      </p>
      <div className="form__row form__row--full">
        <label htmlFor={`${id}-name`}>
          {f.name} {star}
        </label>
        <input id={`${id}-name`} name="name" autoComplete="name" required maxLength={80} {...aria("name")} />
        {err("name")}
      </div>
      <div className="form__row">
        <label htmlFor={`${id}-sport`}>
          {f.sport} {star}
        </label>
        <select id={`${id}-sport`} name="sport" required defaultValue={defaults?.sport ?? ""} {...aria("sport")}>
          <option value="" disabled>
            {f.choose}
          </option>
          {Object.entries(f.sportOptions).map(([v, label]) => (
            <option key={v} value={v}>
              {label}
            </option>
          ))}
        </select>
        {err("sport")}
      </div>
      <div className="form__row">
        <label htmlFor={`${id}-resort`}>
          {f.resort} {star}
        </label>
        <select id={`${id}-resort`} name="resort" required defaultValue={defaults?.resort ?? ""} {...aria("resort")}>
          <option value="" disabled>
            {f.choose}
          </option>
          {resorts.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        {err("resort")}
      </div>
      <div className="form__row form__row--full">
        <label htmlFor={`${id}-lesson`}>
          {f.lesson} {star}
        </label>
        <select id={`${id}-lesson`} name="lesson" required defaultValue={defaults?.lesson ?? ""} {...aria("lesson")}>
          <option value="" disabled>
            {f.choose}
          </option>
          {lessons.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
          <option value="unknown">{f.lessonUnknown}</option>
        </select>
        {err("lesson")}
      </div>
      <div className="form__row">
        <label htmlFor={`${id}-date`}>
          {f.date} {star}
        </label>
        <input id={`${id}-date`} name="date" type="date" required {...aria("date")} />
        {err("date")}
      </div>
      <div className="form__row">
        <label htmlFor={`${id}-time`}>
          {f.time} {star}
        </label>
        <select id={`${id}-time`} name="time" required defaultValue="" aria-describedby={bad.includes("time") ? `${id}-time-err` : `${id}-time-hint`} aria-invalid={bad.includes("time") || undefined}>
          <option value="" disabled>
            {f.choose}
          </option>
          {SLOTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
          <option value="day">{f.timeDay}</option>
          <option value="evening">{f.timeEvening}</option>
          <option value="other">{f.timeOther}</option>
        </select>
        {err("time")}
      </div>
      <p className="form__row form__row--full form__hint" id={`${id}-time-hint`}>
        {f.timeHint}
      </p>
      <div className="form__row">
        <label htmlFor={`${id}-people`}>{f.people}</label>
        <input id={`${id}-people`} name="people" type="number" min={1} max={50} defaultValue={1} inputMode="numeric" />
      </div>
      <div className="form__row">
        <label htmlFor={`${id}-phone`}>{f.phone}</label>
        <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} />
      </div>
      <div className="form__row form__row--full">
        <label htmlFor={`${id}-level`}>{f.level}</label>
        <select id={`${id}-level`} name="level" defaultValue="unknown">
          <option value="unknown">—</option>
          {(["beginner", "intermediate", "advanced"] as const).map((l) => (
            <option key={l} value={l}>
              {d.levels[l].name}
            </option>
          ))}
        </select>
        <ul className="form__hint form__levels">
          {(["beginner", "intermediate", "advanced"] as const).map((l) => (
            <li key={l}>
              <b>{d.levels[l].name}:</b> {d.levels[l].hint.toLowerCase()}
            </li>
          ))}
        </ul>
      </div>
      <div className="form__row form__row--full">
        <label htmlFor={`${id}-comment`}>{f.comment}</label>
        <textarea id={`${id}-comment`} name="comment" rows={3} maxLength={1000} aria-describedby={`${id}-comment-hint`} />
        <p className="form__hint" id={`${id}-comment-hint`}>{f.commentHint}</p>
      </div>
      <p className="form__row form__row--full form__hint">{f.payNote}</p>
      <div className="form__row form__row--full btns">
        <button className="btn btn--accent" type="submit">
          {f.waSubmit}
        </button>
        {phone && (
          <a className="btn btn--ghost" href={`tel:${phone.value}`} data-track="phone_click">
            <span>{f.call}: <span className="nowrap">{phone.display}</span></span>
          </a>
        )}
      </div>
    </form>
  );
}
