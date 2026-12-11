"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { img } from "@/lib/taxonomy";
import { cityName, specialtyName, facilityName } from "@/lib/data";
import type { Person } from "@/lib/types";
import type { Facility, Job } from "@/lib/types";

export function AvailabilityBadge({ status }: { status: Person["availability"] }) {
  const { t } = useLang();
  const label =
    status === "available" ? t.common.available : status === "open" ? t.common.open : t.common.engaged;
  return (
    <span className={`badge badge-${status}`}>
      <span className="badge-dot" aria-hidden="true" />
      {label}
    </span>
  );
}

export function PersonCard({ person }: { person: Person }) {
  const { t, lang } = useLang();
  return (
    <article className="person-card">
      <Link href={`/talent/${person.slug}`} className="person-photo">
        <img src={img(person.photo)} alt={`${person.name[lang]} — ${person.title[lang]}`} loading="lazy" />
        <span className="person-badge">
          <AvailabilityBadge status={person.availability} />
        </span>
      </Link>
      <div className="person-body">
        <h3 className="person-name">
          <Link href={`/talent/${person.slug}`}>{person.name[lang]}</Link>
        </h3>
        <p className="person-title">{person.title[lang]}</p>
        <p className="person-meta">
          <span>{specialtyName(person.specialty, lang)}</span>
          <span className="meta-sep" aria-hidden="true" />
          <span>{cityName(person.city, lang)}</span>
          <span className="meta-sep" aria-hidden="true" />
          <span>
            {person.experience} {t.common.years}
          </span>
        </p>
        <ul className="chip-row">
          {person.skills.slice(0, 2).map((s) => (
            <li key={s.en} className="chip">
              {s[lang]}
            </li>
          ))}
        </ul>
        <Link href={`/talent/${person.slug}`} className="text-link">
          {t.common.viewProfile}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}

export function FacilityCard({ facility, openRoles }: { facility: Facility; openRoles: number }) {
  const { t, lang } = useLang();
  return (
    <article className="facility-card">
      <Link href={`/facilities/${facility.slug}`} className="facility-photo">
        <img src={img(facility.photo)} alt={facility.name[lang]} loading="lazy" />
      </Link>
      <div className="facility-body">
        <div className="facility-top">
          <span className="eyebrow-sm">
            {facility.type === "hospital"
              ? t.facilitiesPage.hospital
              : facility.type === "clinic"
                ? t.facilitiesPage.clinic
                : t.facilitiesPage.center}
          </span>
          <span className="facility-roles">
            {openRoles} {t.facilitiesPage.openRoles}
          </span>
        </div>
        <h3 className="facility-name">
          <Link href={`/facilities/${facility.slug}`}>{facility.name[lang]}</Link>
        </h3>
        <p className="facility-meta">
          {cityName(facility.city, lang)}
          {facility.beds > 0 && (
            <>
              <span className="meta-sep" aria-hidden="true" />
              <span>
                {facility.beds} {t.facilitiesPage.beds}
              </span>
            </>
          )}
          <span className="meta-sep" aria-hidden="true" />
          <span>
            {facility.departments.length} {t.facilitiesPage.departments}
          </span>
        </p>
        <p className="facility-about">{facility.about[lang]}</p>
        <Link href={`/facilities/${facility.slug}`} className="text-link">
          {t.common.viewFacility}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}

export function JobCard({ job, onApply }: { job: Job; onApply: (job: Job) => void }) {
  const { t, lang } = useLang();
  const typeLabel =
    job.type === "full-time" ? t.common.fullTime : job.type === "part-time" ? t.common.partTime : t.common.locum;

  return (
    <article className="job-card">
      <div className="job-head">
        <span className={`pill pill-${job.type}`}>{typeLabel}</span>
        <span className="job-posted">
          {job.postedDays === 0 ? t.common.today : `${job.postedDays} ${t.common.daysAgo}`}
        </span>
      </div>
      <h3 className="job-title">{job.title[lang]}</h3>
      <p className="job-facility">
        <Link href={`/facilities/${job.facility}`}>{facilityName(job.facility, lang)}</Link>
        <span className="meta-sep" aria-hidden="true" />
        <span>{cityName(job.city, lang)}</span>
      </p>
      <p className="job-summary">{job.summary[lang]}</p>
      <dl className="job-facts">
        <div>
          <dt>{t.jobsPage.salary}</dt>
          <dd>{job.salary[lang]}</dd>
        </div>
        <div>
          <dt>{t.jobsPage.experience}</dt>
          <dd>{job.experience[lang]}</dd>
        </div>
      </dl>
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => onApply(job)}>
        {t.common.applyNow}
      </button>
    </article>
  );
}
