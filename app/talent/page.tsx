"use client";

import { useEffect, useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";
import { cities, people, specialties } from "@/lib/data";
import { PersonCard } from "@/components/Cards";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

export default function TalentPage() {
  const { t, lang } = useLang();
  const [q, setQ] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [city, setCity] = useState("");
  const [role, setRole] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get("specialty");
    const c = params.get("city");
    if (s) setSpecialty(s);
    if (c) setCity(c);
  }, []);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return people.filter((p) => {
      if (specialty && p.specialty !== specialty) return false;
      if (city && p.city !== city) return false;
      if (role && p.role !== role) return false;
      if (availableOnly && p.availability !== "available") return false;
      if (!needle) return true;
      const haystack = [
        p.name.en,
        p.name.ar,
        p.title.en,
        p.title.ar,
        ...p.skills.map((s) => s.en),
        ...p.skills.map((s) => s.ar),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [q, specialty, city, role, availableOnly]);

  const hasFilters = Boolean(q || specialty || city || role || availableOnly);

  function clear() {
    setQ("");
    setSpecialty("");
    setCity("");
    setRole("");
    setAvailableOnly(false);
  }

  return (
    <div className="container">
      <div className="page-hero">
        <Reveal>
          <span className="eyebrow">{t.nav.talent}</span>
          <h1>{t.talent.title}</h1>
          <p>{t.talent.sub}</p>
        </Reveal>
      </div>

      <div className="filter-bar" role="search">
        <label className="filter-cell">
          <span>{t.common.search}</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.talent.searchPlaceholder}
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
          <span>{t.common.role}</span>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="">{t.common.allRoles}</option>
            <option value="doctor">{t.common.doctors}</option>
            <option value="nurse">{t.common.nurses}</option>
          </select>
        </label>
      </div>

      <div className="results-line">
        <span className="results-count">
          <strong>{filtered.length}</strong> {t.talent.countLabel}
        </span>
        <div className="filter-row">
          <label className="filter-toggle">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
            />
            {t.talent.availabilityOnly}
          </label>
          {hasFilters && (
            <button type="button" className="clear-btn" onClick={clear}>
              {t.common.clear}
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <strong>{t.common.noResults}</strong>
          <span>{t.common.noResultsSub}</span>
        </div>
      ) : (
        <Stagger className="person-grid">
          {filtered.map((p) => (
            <StaggerItem key={p.slug}>
              <PersonCard person={p} />
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </div>
  );
}
