"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";
import { cities, facilities, jobs, specialties } from "@/lib/data";
import type { Job } from "@/lib/types";
import { JobCard } from "@/components/Cards";
import { ApplyDialog } from "@/components/ApplyDialog";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

export default function JobsPage() {
  const { t, lang } = useLang();
  const [q, setQ] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [active, setActive] = useState<Job | null>(null);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return jobs.filter((j) => {
      if (specialty && j.specialty !== specialty) return false;
      if (city && j.city !== city) return false;
      if (type && j.type !== type) return false;
      if (!needle) return true;
      const facility = facilities.find((f) => f.slug === j.facility);
      const haystack = [
        j.title.en,
        j.title.ar,
        j.summary.en,
        j.summary.ar,
        facility?.name.en ?? "",
        facility?.name.ar ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [q, specialty, city, type]);

  const hasFilters = Boolean(q || specialty || city || type);

  return (
    <div className="container">
      <div className="page-hero">
        <Reveal>
          <span className="eyebrow">{t.nav.jobs}</span>
          <h1>{t.jobsPage.title}</h1>
          <p>{t.jobsPage.sub}</p>
        </Reveal>
      </div>

      <div className="filter-bar">
        <label className="filter-cell">
          <span>{t.common.search}</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.jobsPage.searchPlaceholder}
          />
        </label>
        <label className="filter-cell">
          <span>{t.common.specialty}</span>
          <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
            <option value="">{t.common.all}</option>
            {specialties.map((s) => (
              <option key={s.id} value={s.id}>
                {s[lang]}
              </option>
            ))}
          </select>
        </label>
        <label className="filter-cell">
          <span>{t.common.city}</span>
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">{t.common.all}</option>
            {cities.map((c) => (
              <option key={c.id} value={c.id}>
                {c[lang]}
              </option>
            ))}
          </select>
        </label>
        <label className="filter-cell">
          <span>{t.common.type}</span>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">{t.jobsPage.typeAll}</option>
            <option value="full-time">{t.common.fullTime}</option>
            <option value="part-time">{t.common.partTime}</option>
            <option value="locum">{t.common.locum}</option>
          </select>
        </label>
      </div>

      <div className="results-line">
        <span className="results-count">
          <strong>{filtered.length}</strong> {t.nav.jobs}
        </span>
        {hasFilters && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => {
              setQ("");
              setSpecialty("");
              setCity("");
              setType("");
            }}
          >
            {t.common.clear}
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <strong>{t.common.noResults}</strong>
          <span>{t.jobsPage.noRoles}</span>
        </div>
      ) : (
        <Stagger className="job-grid">
          {filtered.map((j) => (
            <StaggerItem key={j.id}>
              <JobCard job={j} onApply={setActive} />
            </StaggerItem>
          ))}
        </Stagger>
      )}

      <ApplyDialog
        open={Boolean(active)}
        onClose={() => setActive(null)}
        context={
          active
            ? `${active.title[lang]} · ${facilities.find((f) => f.slug === active.facility)?.name[lang] ?? ""}`
            : undefined
        }
      />
    </div>
  );
}
