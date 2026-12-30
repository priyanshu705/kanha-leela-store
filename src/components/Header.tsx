"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { brands } from "@/lib/i18n";
import type { ThemeSlug } from "@/lib/catalog";
import { useStore } from "./store";
import { createBansuri } from "./bansuri";

export function BrandMark({ size = 34 }: { size?: number }) {
  // matki with a peacock feather: one of the logo concepts from the research
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <path d="M30 16 Q34 8 36 2" stroke="#2e7d32" strokeWidth="1.6" fill="none" />
      <ellipse cx="36.5" cy="5" rx="4" ry="6" fill="#1b7f5c" transform="rotate(20 36.5 5)" />
      <circle cx="36.8" cy="4.8" r="1.8" fill="#123b8a" />
      <ellipse cx="24" cy="32" rx="15" ry="13" fill="currentColor" />
      <rect x="15" y="16" width="18" height="6" rx="2" fill="currentColor" />
      <path d="M16 17 q4 -6 8 -2 q4 -5 8 2Z" fill="#fffaf0" />
      <path d="M11 30 Q24 36 37 30" stroke="var(--gold)" strokeWidth="2" fill="none" />
    </svg>
  );
}

export function Header({ slug }: { slug: ThemeSlug }) {
  const { lang, t, count, setCartOpen, brand, setBrand } = useStore();
  const [music, setMusic] = useState(false);
  const flute = useRef<ReturnType<typeof createBansuri> | null>(null);
  const other = lang === "hi" ? "en" : "hi";
  const path = slug === "makhan-chori" ? "" : `/leela/${slug}`;
  const name = brands.find((b) => b.id === brand)!.name[lang];

  useEffect(() => {
    const off = () => {
      if (document.hidden && flute.current) {
        flute.current.stop();
        flute.current = null;
        setMusic(false);
      }
    };
    document.addEventListener("visibilitychange", off);
    return () => {
      document.removeEventListener("visibilitychange", off);
      flute.current?.stop();
    };
  }, []);

  const toggle = async () => {
    if (music) {
      flute.current?.stop();
      flute.current = null;
      setMusic(false);
      return;
    }
    try {
      flute.current = createBansuri();
      await flute.current.start();
      setMusic(true);
    } catch {
      setMusic(false);
    }
  };

  return (
    <header className="top">
      <div className="top-in">
        <Link href={`/${lang}`} className="logo">
          <BrandMark />
          <span>{name}</span>
        </Link>
        <nav className="top-nav" aria-label="main">
          <a href="#leela">{t.themes}</a>
          <a href="#sajao">{t.sajao}</a>
          <a href="#shop">{t.categories}</a>
        </nav>
        <div className="top-act">
          <button className={"chip" + (music ? " on" : "")} onClick={toggle} aria-pressed={music} title={t.music}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
              <path d="M3 18 L21 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="10" cy="13.3" r="1" fill="var(--paper)" /><circle cx="13" cy="11.3" r="1" fill="var(--paper)" />
            </svg>
            <span>{t.music}</span>
            <i className={"eq" + (music ? " play" : "")} aria-hidden><b /><b /><b /></i>
          </button>
          <Link className="chip" href={`/${other}${path}`} hrefLang={other} lang={other}>
            {other === "en" ? "English" : "हिंदी"}
          </Link>
          <button className="chip cart-btn" onClick={() => setCartOpen(true)} aria-label={`${t.cart} (${count})`}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
              <path d="M4 7 h16 l-1.6 11 a2 2 0 0 1 -2 1.7 H7.6 a2 2 0 0 1 -2 -1.7Z M9 7 V5.5 a3 3 0 0 1 6 0 V7" stroke="currentColor" strokeWidth="1.8" fill="none" />
            </svg>
            {count > 0 && <em>{count}</em>}
          </button>
        </div>
      </div>
      <div className="brand-preview" role="group" aria-label={t.brandPreview}>
        <span>{t.brandPreview}:</span>
        {brands.map((b) => (
          <button key={b.id} className={b.id === brand ? "on" : ""} onClick={() => setBrand(b.id)} aria-pressed={b.id === brand}>
            {b.name[lang]}
          </button>
        ))}
      </div>
    </header>
  );
}
