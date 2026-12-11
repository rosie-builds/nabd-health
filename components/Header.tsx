"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { Logo } from "./Logo";

export function Header() {
  const { t, lang, toggle } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "/talent", label: t.nav.talent },
    { href: "/facilities", label: t.nav.facilities },
    { href: "/jobs", label: t.nav.jobs },
    { href: "/for-facilities", label: t.nav.forFacilities },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Nabd home">
          <Logo />
          <span className="brand-tag">{t.nav.demo}</span>
        </Link>

        <nav className="desktop-nav" aria-label={t.nav.menu}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`nav-link${isActive(l.href) ? " is-active" : ""}`}
              aria-current={isActive(l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="lang-toggle"
            onClick={toggle}
            aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
          >
            <span className="lang-toggle-icon" aria-hidden="true">
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="10" cy="10" r="7.2" />
                <path d="M2.8 10h14.4M10 2.8c2.2 2 3.3 4.4 3.3 7.2s-1.1 5.2-3.3 7.2c-2.2-2-3.3-4.4-3.3-7.2S7.8 4.8 10 2.8Z" />
              </svg>
            </span>
            {lang === "en" ? "العربية" : "English"}
          </button>
          <Link href="/for-facilities#post" className="btn btn-primary btn-sm header-cta">
            {t.nav.postRole}
          </Link>
          <button
            type="button"
            className="menu-button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.close : t.nav.menu}
          >
            <span className={`menu-bars${open ? " is-open" : ""}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              className="mobile-nav-backdrop"
              aria-label={t.nav.close}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.div
              id="mobile-nav"
              className="mobile-nav"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <nav className="container mobile-nav-inner" aria-label={t.nav.menu}>
                {links.map((l) => (
                  <Link key={l.href} href={l.href} className="mobile-link" onClick={() => setOpen(false)}>
                    {l.label}
                  </Link>
                ))}
                <Link href="/for-facilities#post" className="btn btn-primary" onClick={() => setOpen(false)}>
                  {t.nav.postRole}
                </Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
