"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { byId, lookProducts, themes, type Theme } from "@/lib/catalog";
import { h, inr, tr } from "@/lib/i18n";
import { KanhaFigure } from "./arts";
import { themeLook } from "./Hero";
import { useStore } from "./store";
import { Pic, ProductCard } from "./ui";

export function ShopTheLook({ theme }: { theme: Theme }) {
  const { t } = useStore();
  return (
    <section id="look" className="band look">
      <div className="wrap">
        <h2>{t.shopLook}</h2>
        <p className="sub">{t.shopLookSub}</p>
        <div className="rail">
          {lookProducts(theme).map((p, i) => <ProductCard key={p.id} p={p} n={i + 1} />)}
        </div>
      </div>
    </section>
  );
}

export function ProductSheet() {
  const { lang, t, sheet, openSheet, add, say } = useStore();
  const p = sheet ? byId(sheet) : null;
  const [size, setSize] = useState<string | undefined>();
  const [done, setDone] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSize(p?.sizes?.[2]);
    setDone(false);
  }, [p]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && openSheet(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [openSheet]);
  if (!p) return null;
  return (
    <div className="overlay" onClick={() => openSheet(null)}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={tr(p.name, lang)} onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={() => openSheet(null)} aria-label={t.close}>×</button>
        <div className="sheet-art"><Pic p={p} /></div>
        <div className="sheet-body">
          <h3>{tr(p.name, lang)}</h3>
          <p className="price big">{inr(p.price)} {p.mrp && <s>{inr(p.mrp)}</s>}</p>
          {p.sizes && (
            <fieldset className="sizes">
              <legend>{t.size}</legend>
              {p.sizes.map((s) => (
                <button key={s} type="button" className={s === size ? "on" : ""} onClick={() => setSize(s)} aria-pressed={s === size}>{s}</button>
              ))}
              {(p.category === "poshak" || p.category === "shringar") && <small>{t.sizeHint}</small>}
            </fieldset>
          )}
          <button
            className="btn"
            onClick={() => {
              add({ productId: p.id, size, price: p.price });
              setDone(true);
              say(h(lang, "Cart में जुड़ गया ✓", "Added to cart ✓"));
              setTimeout(() => openSheet(null), 700);
            }}
          >
            {done ? t.added + " ✓" : t.addToCart}
          </button>
          <Link className="link-under" href={`/${lang}/product/${p.id}`} onClick={() => openSheet(null)}>
            {h(lang, "पूरी जानकारी और 3D view देखें →", "Full details and 3D view →")}
          </Link>
          <ul className="ticks">
            <li>{t.trust1}</li><li>{t.trust2}</li><li>{t.trust3}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ThemeStrip({ current }: { current?: Theme }) {
  const { lang, t } = useStore();
  return (
    <section id="leela" className="band leelas">
      <div className="wrap">
        <h2>{t.themes}</h2>
        <p className="sub">{t.themesSub}</p>
        <div className="leela-grid">
          {themes.map((th) => (
            <Link
              key={th.slug}
              href={`/${lang}/leela/${th.slug}`}
              className={"leela" + (th.slug === current?.slug ? " on" : "")}
              data-theme={th.slug}
              aria-current={th.slug === current?.slug ? "page" : undefined}
            >
              <KanhaFigure look={themeLook(th)} className="mini" />
              <span>{tr(th.title, lang)}</span>
              <small>{tr(th.line, lang)}</small>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Trust() {
  const { t } = useStore();
  return (
    <section className="trust">
      <div className="wrap trust-row">
        {[t.trust1, t.trust2, t.trust3, t.trust4].map((x) => <p key={x}>{x}</p>)}
      </div>
    </section>
  );
}

