"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";

type Props = {
  open: boolean;
  onClose: () => void;
  context?: string;
  kind?: "job" | "interview";
};

function makeRef() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 5; i += 1) out += chars[Math.floor(Math.random() * chars.length)];
  return `NB-${out}`;
}

export function ApplyDialog({ open, onClose, context, kind = "job" }: Props) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", years: "", message: "" });
  const [consent, setConsent] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setSent(false);
    setError("");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => firstField.current?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !consent) {
      setError(t.apply.required);
      return;
    }
    setError("");
    setReference(makeRef());
    setSent(true);
  }

  const title = kind === "interview" ? t.apply.interviewTitle : t.apply.title;
  const successTitle = kind === "interview" ? t.apply.interviewTitle : t.apply.successTitle;
  const successSub = kind === "interview" ? t.apply.interviewSub : t.apply.successSub;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="dialog-backdrop"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="dialog-close" onClick={onClose} aria-label={t.apply.cancel}>
              <svg viewBox="0 0 20 20" width="18" height="18" stroke="currentColor" strokeWidth="1.8" fill="none">
                <path d="M5 5l10 10M15 5 5 15" strokeLinecap="round" />
              </svg>
            </button>

            {sent ? (
              <div className="dialog-success">
                <span className="success-mark" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4.5 12.5l5 5 10-11" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h2 id="dialog-title">{successTitle}</h2>
                <p>{successSub}</p>
                <div className="success-ref">
                  <span>{t.apply.reference}</span>
                  <strong>{reference}</strong>
                </div>
                <button type="button" className="btn btn-primary" onClick={onClose}>
                  {t.apply.done}
                </button>
              </div>
            ) : (
              <form className="dialog-form" onSubmit={submit}>
                <h2 id="dialog-title">{title}</h2>
                <p className="dialog-sub">
                  {context ? <strong className="dialog-context">{context}</strong> : null}
                  {t.apply.consent}
                </p>

                <div className="field-grid">
                  <label className="field">
                    <span>{t.apply.name}</span>
                    <input
                      ref={firstField}
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label className="field">
                    <span>{t.apply.email}</span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      autoComplete="email"
                      required
                    />
                  </label>
                  <label className="field">
                    <span>{t.apply.phone}</span>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      autoComplete="tel"
                    />
                  </label>
                  <label className="field">
                    <span>{t.apply.years}</span>
                    <input
                      type="number"
                      min="0"
                      max="50"
                      value={form.years}
                      onChange={(e) => setForm({ ...form, years: e.target.value })}
                    />
                  </label>
                </div>

                <label className="field">
                  <span>{t.apply.message}</span>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t.apply.messagePlaceholder}
                  />
                </label>

                <label className="checkbox">
                  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                  <span>{t.apply.consent}</span>
                </label>

                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}

                <div className="dialog-actions">
                  <button type="button" className="btn btn-ghost" onClick={onClose}>
                    {t.apply.cancel}
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {t.apply.submit}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
