"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { Logo } from "./Logo";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p className="footer-blurb">{t.footer.blurb}</p>
        </div>

        <div className="footer-col">
          <h3>{t.footer.explore}</h3>
          <Link href="/talent">{t.nav.talent}</Link>
          <Link href="/facilities">{t.nav.facilities}</Link>
          <Link href="/jobs">{t.nav.jobs}</Link>
          <Link href="/for-facilities">{t.nav.forFacilities}</Link>
        </div>

        <div className="footer-col footer-demo">
          <h3>{t.footer.demoTitle}</h3>
          <p>{t.footer.demo}</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>{t.footer.copyright.replace("2026", String(year))}</span>
        <span className="footer-built">
          {t.footer.built}
          <span className="dot" aria-hidden="true" />
          Next.js · framer-motion
        </span>
      </div>
    </footer>
  );
}
