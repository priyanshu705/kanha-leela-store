"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { categories, collections, products, type Product } from "@/lib/catalog";
import { h, tr, type Locale } from "@/lib/i18n";
import { ProductArt } from "./arts";
import { useStore } from "./store";
import { ProductCard, ratingFor } from "./ui";

const PRICE = [
  { id: "u300", lo: 0, hi: 300 },
  { id: "300-800", lo: 300, hi: 800 },
  { id: "800-1500", lo: 800, hi: 1500 },
  { id: "o1500", lo: 1500, hi: Infinity },
];
const priceLabel = (id: string, l: Locale) =>
  ({ u300: h(l, "₹300 तक", "Under ₹300"), "300-800": "₹300–800", "800-1500": "₹800–1,500", o1500: h(l, "₹1,500 से ऊपर", "Over ₹1,500") })[id]!;
const SORTS = ["popular", "new", "low", "high"] as const;
const sortLabel = (s: string, l: Locale) =>
  ({ popular: h(l, "लोकप्रिय", "Popular"), new: h(l, "नया पहले", "Newest"), low: h(l, "कम दाम पहले", "Price: low to high"), high: h(l, "ज़्यादा दाम पहले", "Price: high to low") })[s]!;

export function filterProducts(sp: URLSearchParams) {
  const q = (sp.get("q") || "").trim().toLowerCase();
  const cat = sp.get("cat");
  const col = sp.get("col");
  const price = sp.get("price");
  const size = sp.get("size");
  const sort = sp.get("sort") || "popular";
  let list: Product[] = products.filter((p) => {
    if (q && !(p.name.hi + " " + p.name.en + " " + p.category + " " + p.kind + " " + p.desc.en).toLowerCase().includes(q)) return false;
    if (cat && p.category !== cat) return false;
    if (col && !p.collections?.includes(col)) return false;
    if (price) {
      const r = PRICE.find((x) => x.id === price);
      if (r && (p.price < r.lo || p.price >= r.hi)) return false;
    }
    if (size && !p.sizes?.includes(size)) return false;
    return true;
  });
  list = [...list].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    if (sort === "new") return Number(b.badge === "new") - Number(a.badge === "new");
    return ratingFor(b.id).count - ratingFor(a.id).count;
  });
  return list;
}

/** Server-rendered, unfiltered list shown before the filters hydrate. */
export function ShopFallback() {
  const { lang } = useStore();
  return (
    <div className="wrap shop-page">
      <h1 className="page-h">{h(lang, "सारा श्रृंगार", "All shringar")}</h1>
      <div className="grid">{products.map((p) => <ProductCard key={p.id} p={p} />)}</div>
    </div>
  );
}

export function ShopPage() {
  const { lang } = useStore();
  const sp = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const list = useMemo(() => filterProducts(new URLSearchParams(sp.toString())), [sp]);

  const setParam = (k: string, v: string | null) => {
    const n = new URLSearchParams(sp.toString());
    if (v === null || n.get(k) === v) n.delete(k);
    else n.set(k, v);
    router.replace(`${path}${n.size ? "?" + n.toString() : ""}`, { scroll: false });
  };
  const cat = categories.find((c) => c.id === sp.get("cat"));
  const col = collections.find((c) => c.id === sp.get("col"));
  const q = sp.get("q");
  const title = q ? h(lang, `“${q}” के नतीजे`, `Results for “${q}”`) : col ? tr(col.name, lang) : cat ? tr(cat.name, lang) : h(lang, "सारा श्रृंगार", "All shringar");
  const active = ["cat", "col", "price", "size", "q"].filter((k) => sp.get(k));

  const Facets = (
    <>
      <fieldset className="facet">
        <legend>{h(lang, "श्रेणी", "Category")}</legend>
        {categories.map((c) => (
          <label key={c.id} className="fopt">
            <input type="radio" name="cat" checked={sp.get("cat") === c.id} onChange={() => setParam("cat", c.id)} onClick={() => sp.get("cat") === c.id && setParam("cat", null)} />
            <ProductArt kind={c.kind} colors={c.colors} className="ico" />
            {tr(c.name, lang)}
            <small>{products.filter((p) => p.category === c.id).length}</small>
          </label>
        ))}
      </fieldset>
      <fieldset className="facet">
        <legend>{h(lang, "Collection", "Collection")}</legend>
        {collections.map((c) => (
          <label key={c.id} className="fopt">
            <input type="checkbox" checked={sp.get("col") === c.id} onChange={() => setParam("col", c.id)} />
            {tr(c.name, lang)}
          </label>
        ))}
      </fieldset>
      <fieldset className="facet">
        <legend>{h(lang, "दाम", "Price")}</legend>
        {PRICE.map((r) => (
          <label key={r.id} className="fopt">
            <input type="checkbox" checked={sp.get("price") === r.id} onChange={() => setParam("price", r.id)} />
            {priceLabel(r.id, lang)}
          </label>
        ))}
      </fieldset>
      <fieldset className="facet">
        <legend>{h(lang, "Laddu Gopal साइज़", "Laddu Gopal size")}</legend>
        <div className="fsizes">
          {["0", "1", "2", "3", "4", "5", "6"].map((s) => (
            <button key={s} type="button" className={sp.get("size") === s ? "on" : ""} aria-pressed={sp.get("size") === s} onClick={() => setParam("size", s)}>{s}</button>
          ))}
        </div>
        <Link className="link-under small" href={`/${lang}/policy/size-guide`}>{h(lang, "साइज़ कैसे नापें?", "How to measure?")}</Link>
      </fieldset>
    </>
  );

  return (
    <div className="wrap shop-page">
      <nav className="crumbs" aria-label="breadcrumb">
        <Link href={`/${lang}`}>{h(lang, "Home", "Home")}</Link> / <span>{title}</span>
      </nav>
      <div className="shop-head">
        <h1 className="page-h">{title}</h1>
        <p>{list.length} {h(lang, "चीज़ें", "items")}</p>
      </div>
      <div className="shop-bar">
        <button className="chip dark only-mobile" onClick={() => setOpen(true)}>⚙ {h(lang, "Filter", "Filter")} {active.length > 0 && `(${active.length})`}</button>
        <div className="active-f">
          {active.map((k) => (
            <button key={k} className="pill" onClick={() => setParam(k, null)}>
              {k === "cat" ? tr(cat!.name, lang) : k === "col" ? tr(col!.name, lang) : k === "price" ? priceLabel(sp.get("price")!, lang) : k === "size" ? `${h(lang, "साइज़", "Size")} ${sp.get("size")}` : `“${q}”`} ×
            </button>
          ))}
          {active.length > 1 && <button className="link-under" onClick={() => router.replace(path, { scroll: false })}>{h(lang, "सब हटाएँ", "Clear all")}</button>}
        </div>
        <label className="sort">
          <span>{h(lang, "क्रम", "Sort")}</span>
          <select value={sp.get("sort") || "popular"} onChange={(e) => setParam("sort", e.target.value === "popular" ? null : e.target.value)}>
            {SORTS.map((s) => <option key={s} value={s}>{sortLabel(s, lang)}</option>)}
          </select>
        </label>
      </div>
      <div className="shop-layout">
        <aside className="facets">{Facets}</aside>
        <div>
          {list.length ? (
            <div className="grid">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          ) : (
            <div className="empty-state">
              <p>{h(lang, "इन filters में कुछ नहीं मिला।", "Nothing matches these filters.")}</p>
              <button className="btn small" onClick={() => router.replace(path)}>{h(lang, "Filters हटाएँ", "Clear filters")}</button>
            </div>
          )}
        </div>
      </div>
      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <div className="fsheet" role="dialog" aria-modal="true" aria-label="Filter" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h3>{h(lang, "Filter", "Filter")}</h3>
              <button className="x" onClick={() => setOpen(false)} aria-label="close">×</button>
            </div>
            {Facets}
            <button className="btn wide" onClick={() => setOpen(false)}>{h(lang, `${list.length} चीज़ें देखें`, `Show ${list.length} items`)}</button>
          </div>
        </div>
      )}
    </div>
  );
}
