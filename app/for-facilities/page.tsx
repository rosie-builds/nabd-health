"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { cities, specialties } from "@/lib/data";
import { img } from "@/lib/taxonomy";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  return (
    <div className={`faq-item${open ? " is-open" : ""}`}>
      <button type="button" className="faq-q" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span>{q}</span>
        <svg
          className={`faq-icon${open ? " is-open" : ""}`}
          viewBox="0 0 20 20"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          aria-hidden="true"
        >
          <path d="M10 4v12M4 10h12" strokeLinecap="round" />
        </svg>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="faq-a"
            initial={reduce ? { height: "auto" } : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { height: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PostRoleForm() {
  const { t, lang } = useLang();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ facility: "", role: "", specialty: "", city: "", email: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.facility.trim() || !form.role.trim()) return;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="post-card post-success">
        <span className="success-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4.5 12.5l5 5 10-11" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3>{t.apply.successTitle}</h3>
        <p>{t.apply.successSub}</p>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSent(false)}>
          {t.apply.cancel}
        </button>
      </div>
    );
  }

  return (
    <form className="post-card" onSubmit={submit}>
      <h3>{t.forFacilities.ctaTitle}</h3>
      <p className="post-sub">{t.forFacilities.ctaSub}</p>
      <div className="field-grid">
        <label className="field">
          <span>{lang === "ar" ? "اسم المؤسسة" : "Facility name"}</span>
          <input
            type="text"
            value={form.facility}
            onChange={(e) => setForm({ ...form, facility: e.target.value })}
            required
          />
        </label>
        <label className="field">
          <span>{lang === "ar" ? "المسمى الوظيفي" : "Role title"}</span>
          <input type="text" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required />
        </label>
        <label className="field">
          <span>{t.common.specialty}</span>
          <select value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })}>
            <option value="">{t.common.all}</option>
            {specialties.map((s) => (
              <option key={s.id} value={s.id}>
                {s[lang]}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{t.common.city}</span>
          <select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}>
            <option value="">{t.common.all}</option>
            {cities.map((c) => (
              <option key={c.id} value={c.id}>
                {c[lang]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="field">
        <span>{t.apply.email}</span>
        <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </label>
      <p className="post-note">{t.apply.consent}</p>
      <button type="submit" className="btn btn-primary">
        {t.forFacilities.cta}
      </button>
    </form>
  );
}

export default function ForFacilitiesPage() {
  const { t } = useLang();

  return (
    <div className="container">
      <div className="page-hero">
        <Reveal>
          <span className="eyebrow">{t.nav.forFacilities}</span>
          <h1>{t.forFacilities.title}</h1>
          <p>{t.forFacilities.sub}</p>
          <div className="cta-actions hero-actions">
            <a href="#post" className="btn btn-primary">
              {t.forFacilities.cta}
            </a>
            <a href="#how" className="btn btn-ghost">
              {t.forFacilities.stepsTitle}
            </a>
          </div>
        </Reveal>
      </div>

      <section className="section" id="how">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">{t.forFacilities.stepsTitle}</span>
            <h2>{t.forFacilities.stepsTitle}</h2>
          </div>
        </Reveal>
        <Stagger className="steps-grid">
          {t.forFacilities.steps.map((s, i) => (
            <StaggerItem key={s.title}>
              <div className="step-card">
                <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="section">
        <div className="split">
          <Reveal>
            <div className="split-img">
              <img
                src={img("/img/h2.jpg")}
                alt={t.facilitiesPage.title}
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <span className="eyebrow">{t.forFacilities.featuresTitle}</span>
              <h2 className="split-title">{t.forFacilities.featuresTitle}</h2>
              <div className="feature-grid">
                {t.forFacilities.features.map((f) => (
                  <div className="feature-card" key={f.title}>
                    <span className="feature-icon" aria-hidden="true">
                      <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div>
                      <h3>{f.title}</h3>
                      <p>{f.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">{t.forFacilities.faqTitle}</span>
            <h2>{t.forFacilities.faqTitle}</h2>
          </div>
        </Reveal>
        <div className="faq-list">
          {t.forFacilities.faq.map((item) => (
            <Faq key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      <section className="section" id="post">
        <div className="post-wrap">
          <Reveal>
            <PostRoleForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
