"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { img } from "@/lib/taxonomy";
import { cityName, specialtyName, relatedPeople } from "@/lib/data";
import type { Person } from "@/lib/types";
import { AvailabilityBadge, PersonCard } from "./Cards";
import { ApplyDialog } from "./ApplyDialog";

export function PersonProfile({ person }: { person: Person }) {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const related = relatedPeople(person.slug, 3);

  return (
    <div className="container">
      <div className="profile-hero">
        <div className="profile-photo">
          <img src={img(person.photo)} alt={`${person.name[lang]} — ${person.title[lang]}`} />
        </div>

        <div className="profile-head">
          <span className="eyebrow">{t.nav.talent}</span>
          <h1>{person.name[lang]}</h1>
          <p className="profile-role">{person.title[lang]}</p>

          <div className="profile-facts">
            <div className="fact">
              <dt>{t.common.specialty}</dt>
              <dd>{specialtyName(person.specialty, lang)}</dd>
            </div>
            <div className="fact">
              <dt>{t.common.city}</dt>
              <dd>{cityName(person.city, lang)}</dd>
            </div>
            <div className="fact">
              <dt>{t.common.experience}</dt>
              <dd>
                {person.experience} {t.common.years}
              </dd>
            </div>
            <div className="fact">
              <dt>{t.common.availability}</dt>
              <dd>
                <AvailabilityBadge status={person.availability} />
              </dd>
            </div>
          </div>

          <div className="profile-actions">
            <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>
              {t.profile.request}
            </button>
            <Link href="/talent" className="btn btn-ghost">
              {t.profile.backToTalent}
            </Link>
          </div>
          <p className="profile-note">{t.profile.interviewNote}</p>
        </div>
      </div>

      <div className="detail-grid">
        <section className="detail-section">
          <h2>{t.profile.about}</h2>
          <p className="prose">{person.bio[lang]}</p>
        </section>

        <section className="detail-section">
          <h2>{t.profile.skills}</h2>
          <ul className="skill-list">
            {person.skills.map((s) => (
              <li key={s.en} className="skill-item">
                {s[lang]}
              </li>
            ))}
          </ul>
        </section>

        <section className="detail-section">
          <h2>{t.profile.availability}</h2>
          <ul className="info-list">
            <li>
              <strong>{t.profile.shift}:</strong> {person.shift[lang]}
            </li>
            <li>
              <strong>{t.common.city}:</strong> {cityName(person.city, lang)}
            </li>
          </ul>
        </section>

        <section className="detail-section">
          <h2>{t.profile.languages}</h2>
          <ul className="info-list">
            {person.languages.map((l) => (
              <li key={l.en}>
                <strong>{l[lang]}</strong>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {related.length > 0 && (
        <section className="detail-section">
          <h2>{t.profile.related}</h2>
          <div className="related-grid">
            {related.map((p) => (
              <PersonCard key={p.slug} person={p} />
            ))}
          </div>
        </section>
      )}

      <ApplyDialog
        open={open}
        onClose={() => setOpen(false)}
        kind="interview"
        context={`${person.name[lang]} · ${person.title[lang]}`}
      />
    </div>
  );
}
