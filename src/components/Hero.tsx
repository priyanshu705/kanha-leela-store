"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { byId, type Theme } from "@/lib/catalog";
import { inr, tr } from "@/lib/i18n";
import { KanhaFigure, type Look } from "./arts";
import { Scene } from "./Scenes";
import { useStore } from "./store";

export const themeLook = (theme: Theme): Look => {
  const extra = byId(theme.look.extra);
  return {
    poshak: byId(theme.look.poshak).colors,
    mukut: byId(theme.look.mukut).colors,
    mala: true,
    bansuri: true,
    makhan: theme.slug === "makhan-chori",
    prop: { kind: extra.kind, colors: extra.colors },
  };
};

export function Hero({ theme }: { theme: Theme }) {
  const { lang, t, openSheet } = useStore();
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const el = root.current!;
      gsap.from(el.querySelectorAll(".hero-copy > *"), { y: 24, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" });
      gsap.from(el.querySelector(".figure"), { y: 40, opacity: 0, scale: 0.94, duration: 1.2, ease: "power3.out", delay: 0.15 });
      gsap.from(el.querySelectorAll(".spot"), { scale: 0, opacity: 0, duration: 0.5, stagger: 0.12, delay: 1, ease: "back.out(2)" });
      el.querySelectorAll<SVGGElement>("[data-depth]").forEach((g) => {
        const d = parseFloat(g.dataset.depth || "0");
        gsap.to(g, { y: () => d * 260, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      });
      gsap.to(el.querySelector(".figure"), { y: -60, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, [theme.slug]);

  const look = themeLook(theme);
  return (
    <section ref={root} className={"hero" + (paused ? " paused" : "")} aria-label={tr(theme.title, lang)}>
      <Scene slug={theme.slug} />
      <div className="hero-in">
        <div className="hero-copy">
          <p className="kicker">{t.tagline}</p>
          <h1>{tr(theme.title, lang)}</h1>
          <p className="lede">{tr(theme.line, lang)}</p>
          <div className="cta">
            <a className="btn" href="#look">{t.explore}</a>
            <Link className="btn ghost" href={`/${lang}/sajao`}>{t.tryOn}</Link>
          </div>
        </div>
        <div className="figure">
          <KanhaFigure look={look} className="kanha" />
          {theme.hotspots.map((h) => {
            const p = byId(h.productId);
            return (
              <button
                key={h.productId}
                className="spot"
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                onClick={() => openSheet(p.id)}
                aria-label={`${tr(h.label, lang)}: ${tr(p.name, lang)}, ${inr(p.price)}`}
              >
                <span className="spot-tip">{tr(h.label, lang)} · {inr(p.price)}</span>
              </button>
            );
          })}
        </div>
      </div>
      <button className="pause" onClick={() => setPaused((v) => !v)} aria-pressed={paused}>
        {paused ? t.playMotion : t.reduceMotion}
      </button>
    </section>
  );
}
