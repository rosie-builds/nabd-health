"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { cities, people, specialties, stats, jobsForFacility, facilities } from "@/lib/data";
import { img } from "@/lib/taxonomy";
import { PersonCard, FacilityCard } from "@/components/Cards";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { Counter } from "@/components/Counter";

export default function HomePage() {
  const { t, lang } = useLang();
  const router = useRouter();
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const [specialty, setSpecialty] = useState("");
  const [city, setCity] = useState("");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 50]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.06]);

  const featured = people.filter((p) => p.availability === "available").slice(0, 4);
  const previewFacilities = facilities.slice(0, 2);

  function search(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (specialty) params.set("specialty", specialty);
    if (city) params.set("city", city);
    const qs = params.toString();
    router.push(qs ? `/talent?${qs}` : "/talent");
  }

  return (
    <>
      <section className="hero" ref={heroRef}>
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{t.home.eyebrow}</span>
            <h1>
              {t.home.title.replace(t.home.titleAccent, "").trim()}{" "}
              <span className="accent">{t.home.titleAccent}</span>
            </h1>
            <p className="hero-sub">{t.home.sub}</p>

            <form className="search-card" onSubmit={search} role="search">
              <label className="search-field">
                <span>{t.home.searchSpecialty}</span>
                <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
                  <option value="">{t.common.all}</option>
                  {specialties.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s[lang]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="search-field">
                <span>{t.home.searchCity}</span>
                <select value={city} onChange={(e) => setCity(e.target.value)}>
                  <option value="">{t.common.all}</option>
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c[lang]}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className="btn btn-primary">
                {t.home.searchBtn}
              </button>
            </form>

            <div className="stats-strip">
              {stats.map((s) => (
                <div key={s.key}>
                  <span className="stat-value">
                    <Counter to={s.value} suffix={s.suffix} />
                  </span>
                  <span className="stat-label">{t.home.stats[s.key]}</span>
                </div>
              ))}
            </div>
            <p className="hero-note">{t.home.stats.label}</p>
          </div>

          <motion.div className="hero-visual" style={{ y: imageY, scale: imageScale }}>
            <div className="hero-image">
              <img
                src={img("/img/hero.jpg")}
                alt={
                  lang === "ar"
                    ? "طبيب وممرضة يسيران في ممر مستشفى حديث"
                    : "A doctor and a nurse walking through a modern hospital corridor"
                }
                fetchPriority="high"
              />
            </div>
            <div className="hero-float">
              <span className="hero-float-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 13h4l2-6 3 11 2.5-6.5L17 13h3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span>
                <strong>48h</strong>
                <span>{t.home.stats.shortlist}</span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">{t.home.eyebrowSpecialties}</span>
              <h2>{t.home.specialtiesTitle}</h2>
              <p>{t.home.specialtiesSub}</p>
            </div>
          </Reveal>
          <Stagger className="specialty-grid">
            {specialties.map((s) => {
              const count = people.filter((p) => p.specialty === s.id).length;
              return (
                <StaggerItem key={s.id}>
                  <Link href={`/talent?specialty=${s.id}`} className="specialty-card">
                    <span>{s[lang]}</span>
                    <span className="count">{count}</span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head-row">
            <Reveal>
              <div className="section-head">
                <span className="eyebrow">{t.home.eyebrowTalent}</span>
                <h2>{t.home.talentTitle}</h2>
                <p>{t.home.talentSub}</p>
              </div>
            </Reveal>
            <Link href="/talent" className="text-link">
              {t.home.talentAll}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
          <Stagger className="person-grid">
            {featured.map((p) => (
              <StaggerItem key={p.slug}>
                <PersonCard person={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">{t.home.eyebrowHow}</span>
              <h2>{t.home.howTitle}</h2>
              <p>{t.home.howSub}</p>
            </div>
          </Reveal>
          <Stagger className="steps-grid">
            {t.home.steps.map((step, i) => (
              <StaggerItem key={step.title}>
                <div className="step-card">
                  <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div>
                <span className="eyebrow">{t.nav.forFacilities}</span>
                <h2 className="split-title">{t.home.facilitiesTitle}</h2>
                <p className="split-sub">{t.home.facilitiesSub}</p>
                <ul className="check-list">
                  {t.home.facilitiesPoints.map((point) => (
                    <li key={point}>
                      <span className="check" aria-hidden="true">
                        <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.4">
                          <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <Link href="/for-facilities" className="btn btn-primary">
                  {t.home.facilitiesCta}
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="split-img">
                <img
                  src={img("/img/team.jpg")}
                  alt={
                    lang === "ar"
                      ? "فريق إداري في مستشفى يراجع بيانات التوظيف"
                      : "A hospital administration team reviewing hiring plans"
                  }
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">{t.home.eyebrowQuotes}</span>
              <h2>{t.home.quotesTitle}</h2>
            </div>
          </Reveal>
          <Stagger className="quote-grid">
            {t.home.quotes.map((q) => (
              <StaggerItem key={q.name + q.role}>
                <figure className="quote-card">
                  <svg className="quote-mark" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                    <path
                      d="M9 6H5.5A2.5 2.5 0 0 0 3 8.5v4A2.5 2.5 0 0 0 5.5 15H8v1.5A3.5 3.5 0 0 1 4.5 20v-2A1.5 1.5 0 0 0 6 16.5V15H5.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M20 6h-3.5A2.5 2.5 0 0 0 14 8.5v4A2.5 2.5 0 0 0 16.5 15H19v1.5a3.5 3.5 0 0 1-3.5 3.5v-2a1.5 1.5 0 0 0 1.5-1.5V15h-.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <blockquote>{q.quote}</blockquote>
                  <figcaption>
                    <strong>{q.name}</strong>
                    <span>{q.role}</span>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="cta-band">
              <div>
                <h2>{t.home.ctaTitle}</h2>
                <p>{t.home.ctaSub}</p>
              </div>
              <div className="cta-actions">
                <Link href="/talent" className="btn btn-primary">
                  {t.home.ctaPrimary}
                </Link>
                <Link href="/for-facilities" className="btn btn-ghost">
                  {t.home.ctaSecondary}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head-row">
            <Reveal>
              <div className="section-head">
                <span className="eyebrow">{t.home.eyebrowFacilities}</span>
                <h2>{t.facilitiesPage.title}</h2>
                <p>{t.facilitiesPage.sub}</p>
              </div>
            </Reveal>
            <Link href="/facilities" className="text-link">
              {t.common.viewFacility}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
          <div className="facility-grid">
            {previewFacilities.map((f) => (
              <FacilityCard key={f.slug} facility={f} openRoles={jobsForFacility(f.slug).length} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
