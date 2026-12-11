"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { img } from "@/lib/taxonomy";
import { cityName, jobsForFacility } from "@/lib/data";
import type { Facility, Job } from "@/lib/types";
import { JobCard } from "./Cards";
import { ApplyDialog } from "./ApplyDialog";

export function FacilityProfile({ facility }: { facility: Facility }) {
  const { t, lang } = useLang();
  const roles = jobsForFacility(facility.slug);
  const [job, setJob] = useState<Job | null>(null);

  const typeLabel =
    facility.type === "hospital"
      ? t.facilitiesPage.hospital
      : facility.type === "clinic"
        ? t.facilitiesPage.clinic
        : t.facilitiesPage.center;

  return (
    <div className="container">
      <div className="facility-hero">
        <div>
          <span className="eyebrow">{typeLabel}</span>
          <h1>{facility.name[lang]}</h1>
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
            <span className="meta-sep" aria-hidden="true" />
            <span>
              {roles.length} {t.facilitiesPage.openRoles}
            </span>
          </p>
          <p className="prose facility-intro">{facility.about[lang]}</p>
          <p className="profile-note">{facility.hiring[lang]}</p>
        </div>
        <div className="facility-hero-img">
          <img src={img(facility.photo)} alt={facility.name[lang]} />
        </div>
      </div>

      <section className="detail-section">
        <h2>{t.facilityPage.departments}</h2>
        <div className="dept-grid">
          {facility.departments.map((d) => (
            <div key={d.en} className="dept-card">
              {d[lang]}
            </div>
          ))}
        </div>
      </section>

      <section className="detail-section">
        <div className="section-head-row">
          <h2>{t.facilityPage.openRoles}</h2>
          <Link href="/jobs" className="text-link">
            {t.nav.jobs}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
        {roles.length === 0 ? (
          <p className="empty-state">{t.facilityPage.noRoles}</p>
        ) : (
          <div className="job-grid">
            {roles.map((j) => (
              <JobCard key={j.id} job={j} onApply={setJob} />
            ))}
          </div>
        )}
      </section>

      <div className="detail-section">
        <Link href="/facilities" className="btn btn-ghost">
          {t.facilityPage.backToFacilities}
        </Link>
      </div>

      <ApplyDialog
        open={Boolean(job)}
        onClose={() => setJob(null)}
        context={job ? `${job.title[lang]} · ${facility.name[lang]}` : undefined}
      />
    </div>
  );
}
