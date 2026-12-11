"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";
import { cities, facilities, jobsForFacility } from "@/lib/data";
import { FacilityCard } from "@/components/Cards";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

export default function FacilitiesPage() {
  const { t, lang } = useLang();
  const [city, setCity] = useState("");
  const [type, setType] = useState("");

  const filtered = useMemo(
    () =>
      facilities.filter((f) => {
        if (city && f.city !== city) return false;
        if (type && f.type !== type) return false;
        return true;
      }),
    [city, type],
  );

  return (
    <div className="container">
      <div className="page-hero">
        <Reveal>
          <span className="eyebrow">{t.nav.facilities}</span>
          <h1>{t.facilitiesPage.title}</h1>
          <p>{t.facilitiesPage.sub}</p>
        </Reveal>
      </div>

      <div className="filter-bar filter-bar-two">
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
            <option value="">{t.facilitiesPage.typeAll}</option>
            <option value="hospital">{t.facilitiesPage.hospital}</option>
            <option value="clinic">{t.facilitiesPage.clinic}</option>
            <option value="center">{t.facilitiesPage.center}</option>
          </select>
        </label>
      </div>

      <div className="results-line">
        <span className="results-count">
          <strong>{filtered.length}</strong> {t.nav.facilities}
        </span>
        {(city || type) && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => {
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
          <span>{t.common.noResultsSub}</span>
        </div>
      ) : (
        <Stagger className="facility-grid">
          {filtered.map((f) => (
            <StaggerItem key={f.slug}>
              <FacilityCard facility={f} openRoles={jobsForFacility(f.slug).length} />
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </div>
  );
}
