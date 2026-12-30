"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { byId, categories, lookProducts, products, themes, type Product, type Theme } from "@/lib/catalog";
import { brands, inr, tr } from "@/lib/i18n";
import { KanhaFigure, ProductArt } from "./arts";
import { themeLook } from "./Hero";
import { useStore } from "./store";

export function ProductCard({ p, n }: { p: Product; n?: number }) {
  const { lang, t, add, openSheet } = useStore();
  const [done, setDone] = useState(false);
  return (
    <article className="card">
      <button className="card-art" onClick={() => openSheet(p.id)} aria-label={tr(p.name, lang)}>
        {n !== undefined && <span className="num">{n}</span>}
        <ProductArt kind={p.kind} colors={p.colors} />
      </button>
      <h3>{tr(p.name, lang)}</h3>
      <p className="price">
        {inr(p.price)} {p.mrp && <s>{inr(p.mrp)}</s>}
      </p>
      <button
        className="btn small"
        onClick={() => {
          if (p.sizes) return openSheet(p.id);
          add({ productId: p.id, price: p.price });
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        }}
      >
        {done ? t.added + " ✓" : p.sizes ? (lang === "hi" ? "साइज़ चुनें" : "Choose size") : t.addToCart}
      </button>
    </article>
  );
}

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
  const { lang, t, sheet, openSheet, add } = useStore();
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
        <div className="sheet-art"><ProductArt kind={p.kind} colors={p.colors} /></div>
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
              setTimeout(() => openSheet(null), 700);
            }}
          >
            {done ? t.added + " ✓" : t.addToCart}
          </button>
          <ul className="ticks">
            <li>{t.trust1}</li><li>{t.trust2}</li><li>{t.trust3}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ThemeStrip({ current }: { current: Theme }) {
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
              href={th.slug === "makhan-chori" ? `/${lang}` : `/${lang}/leela/${th.slug}`}
              className={"leela" + (th.slug === current.slug ? " on" : "")}
              data-theme={th.slug}
              aria-current={th.slug === current.slug ? "page" : undefined}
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

const poshaks = products.filter((p) => p.category === "poshak");
const mukuts = products.filter((p) => p.kind === "mukut");

export function Sajao() {
  const { lang, t, add, setCartOpen } = useStore();
  const [po, setPo] = useState(poshaks[0].id);
  const [mu, setMu] = useState(mukuts[0].id);
  const [mala, setMala] = useState(true);
  const [ban, setBan] = useState(true);
  const [size, setSize] = useState("2");
  const ids = [po, mu, ...(mala ? ["mala-vaijayanti"] : []), ...(ban ? ["bansuri-chandan"] : [])];
  const full = ids.reduce((s, id) => s + byId(id).price, 0);
  const price = Math.round(full * 0.9);
  return (
    <section id="sajao" className="band sajao">
      <div className="wrap sajao-grid">
        <div className="stage">
          <KanhaFigure look={{ poshak: byId(po).colors, mukut: byId(mu).colors, mala, bansuri: ban }} className="kanha" />
        </div>
        <div>
          <h2>{t.sajao}</h2>
          <p className="sub">{t.sajaoSub}</p>
          <fieldset className="pick">
            <legend>{t.poshak}</legend>
            {poshaks.map((p) => (
              <button key={p.id} className={"sw" + (p.id === po ? " on" : "")} onClick={() => setPo(p.id)} aria-pressed={p.id === po} title={tr(p.name, lang)}>
                <i style={{ background: `linear-gradient(135deg, ${p.colors[0]} 60%, ${p.colors[1]} 60%)` }} />
                <span>{tr(p.name, lang)}</span>
              </button>
            ))}
          </fieldset>
          <fieldset className="pick">
            <legend>{t.mukut}</legend>
            {mukuts.map((p) => (
              <button key={p.id} className={"sw" + (p.id === mu ? " on" : "")} onClick={() => setMu(p.id)} aria-pressed={p.id === mu}>
                <i style={{ background: `linear-gradient(135deg, ${p.colors[0]} 60%, ${p.colors[1]} 60%)` }} />
                <span>{tr(p.name, lang)}</span>
              </button>
            ))}
          </fieldset>
          <div className="pick row">
            <label><input type="checkbox" id="sj-mala" checked={mala} onChange={(e) => setMala(e.target.checked)} /> {t.mala}</label>
            <label><input type="checkbox" id="sj-ban" checked={ban} onChange={(e) => setBan(e.target.checked)} /> {t.bansuri}</label>
            <label>{t.size}{" "}
              <select id="sj-size" value={size} onChange={(e) => setSize(e.target.value)}>
                {["0", "1", "2", "3", "4", "5", "6"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          </div>
          <p className="price big">{t.setPrice}: {inr(price)} <s>{inr(full)}</s></p>
          <button
            className="btn"
            onClick={() => {
              add({ productId: po, setOf: ids, size, price });
              setCartOpen(true);
            }}
          >
            {t.addSet}
          </button>
        </div>
      </div>
    </section>
  );
}

export function Catalogue() {
  const { lang, t } = useStore();
  const [cat, setCat] = useState<string>("all");
  const list = useMemo(() => (cat === "all" ? products : products.filter((p) => p.category === cat)), [cat]);
  return (
    <section id="shop" className="band shop">
      <div className="wrap">
        <h2>{t.categories}</h2>
        <div className="tabs scroll" role="tablist">
          <button role="tab" aria-selected={cat === "all"} className={cat === "all" ? "on" : ""} onClick={() => setCat("all")}>
            {lang === "hi" ? "सब" : "All"}
          </button>
          {categories.map((c) => (
            <button key={c.id} role="tab" aria-selected={cat === c.id} className={cat === c.id ? "on" : ""} onClick={() => setCat(c.id)}>
              <ProductArt kind={c.kind} colors={c.colors} className="ico" />
              {tr(c.name, lang)}
            </button>
          ))}
        </div>
        <div className="grid">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        <p className="note">{t.sample}</p>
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

export function Footer() {
  const { lang, t, brand } = useStore();
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <strong>{brands.find((b) => b.id === brand)!.name[lang]}</strong>
          <p>{t.tagline}</p>
        </div>
        <ul>{t.policies.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="note">{t.footerNote} © 2027</p>
      </div>
    </footer>
  );
}

export const COD_FEE = 49;

export function Cart() {
  const { lang, t, lines, setQty, cartOpen, setCartOpen, subtotal, setCheckoutOpen } = useStore();
  if (!cartOpen) return null;
  return (
    <div className="overlay" onClick={() => setCartOpen(false)}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={t.cart} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h3>{t.cart}</h3>
          <button className="x" onClick={() => setCartOpen(false)} aria-label={t.close}>×</button>
        </div>
        {lines.length === 0 ? (
          <p className="empty">{t.emptyCart}</p>
        ) : (
          <>
            <ul className="lines">
              {lines.map((l) => {
                const p = byId(l.productId);
                const name = l.setOf ? (lang === "hi" ? "श्रृंगार set: " : "Shringar set: ") + l.setOf.map((id) => tr(byId(id).name, lang)).join(" + ") : tr(p.name, lang);
                return (
                  <li key={l.key}>
                    <ProductArt kind={p.kind} colors={p.colors} className="thumb" />
                    <div>
                      <p>{name}</p>
                      <small>{l.size ? `${t.size} ${l.size} · ` : ""}{inr(l.price)}</small>
                    </div>
                    <div className="qty">
                      <button onClick={() => setQty(l.key, l.qty - 1)} aria-label="−">−</button>
                      <span>{l.qty}</span>
                      <button onClick={() => setQty(l.key, l.qty + 1)} aria-label="+">+</button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <dl className="sum">
              <dt>{t.subtotal}</dt><dd>{inr(subtotal)}</dd>
              <dt>{t.codFee}</dt><dd>{inr(COD_FEE)}</dd>
              <dt className="tot">{t.total}</dt><dd className="tot">{inr(subtotal + COD_FEE)}</dd>
            </dl>
            <button className="btn wide" onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}>{t.checkout}</button>
          </>
        )}
      </aside>
    </div>
  );
}
