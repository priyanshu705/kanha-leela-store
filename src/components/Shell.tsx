"use client";
// Site chrome shared by every page: announcement bar, header (search, wishlist, cart, bansuri, language),
// mobile menu, cart drawer, quick-add sheet, toast and footer.
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { byId, categories, products, themes, type ThemeSlug } from "@/lib/catalog";
import { brands, COD_FEE, FREE_SHIP_AT, h, inr, shippingFor, tr, type Dict, type Locale } from "@/lib/i18n";
import { ProductArt } from "./arts";
import { createBansuri } from "./bansuri";
import { ProductSheet } from "./Sections";
import { StoreProvider, useStore } from "./store";
import { Pic } from "./ui";

export function BrandMark({ size = 34 }: { size?: number }) {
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

const Icon = {
  search: <path d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm9.5 16-4.8-4.8" stroke="currentColor" strokeWidth="1.9" fill="none" strokeLinecap="round" />,
  heart: <path d="M12 20 C5 15.2 2.8 11.8 2.8 8.7 A4.4 4.4 0 0 1 12 6.6 A4.4 4.4 0 0 1 21.2 8.7 C21.2 11.8 19 15.2 12 20Z" stroke="currentColor" strokeWidth="1.8" fill="none" />,
  bag: <path d="M4 7 h16 l-1.6 11 a2 2 0 0 1 -2 1.7 H7.6 a2 2 0 0 1 -2 -1.7Z M9 7 V5.5 a3 3 0 0 1 6 0 V7" stroke="currentColor" strokeWidth="1.8" fill="none" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
};
const Svg = ({ d }: { d: React.ReactNode }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>{d}</svg>
);

/** Which colour theme a path uses: leela pages use their own, everything else the warm Makhan palette. */
const themeOf = (path: string): ThemeSlug => {
  const m = path.match(/\/leela\/([a-z-]+)/);
  return (themes.find((t) => t.slug === m?.[1])?.slug ?? "makhan-chori") as ThemeSlug;
};

export function Shell({ lang, t, children }: { lang: Locale; t: Dict; children: React.ReactNode }) {
  const path = usePathname();
  return (
    <StoreProvider lang={lang} t={t}>
      <div className="site" data-theme={themeOf(path)} data-page={path.split("/")[2] || "home"}>
        <a className="skip" href="#main">{h(lang, "सीधे content पर जाएँ", "Skip to content")}</a>
        <Announce />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ProductSheet />
        <CartDrawer />
        <Toast />
      </div>
    </StoreProvider>
  );
}

function Announce() {
  const { lang } = useStore();
  const msgs = [
    h(lang, `₹${FREE_SHIP_AT} से ऊपर free shipping`, `Free shipping above ₹${FREE_SHIP_AT}`),
    h(lang, "पूरे भारत में Cash on Delivery", "Cash on Delivery across India"),
    h(lang, "Janmashtami 2027 (25 अगस्त) की पोशाक अभी से book करें", "Pre-book Janmashtami 2027 (25 Aug) poshak now"),
  ];
  return (
    <div className="announce" aria-label={h(lang, "सूचना", "Announcements")}>
      <div className="announce-track">
        {[...msgs, ...msgs].map((m, i) => <span key={i} aria-hidden={i >= msgs.length}>✦ {m}</span>)}
      </div>
    </div>
  );
}

function Header() {
  const { lang, t, count, wish, setCartOpen, brand } = useStore();
  const path = usePathname();
  const [music, setMusic] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const flute = useRef<ReturnType<typeof createBansuri> | null>(null);
  const other = lang === "hi" ? "en" : "hi";
  const rest = path.replace(/^\/(hi|en)/, "");
  const name = brands.find((b) => b.id === brand)!.name[lang];

  useEffect(() => {
    // Close the mobile menu after navigating.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenu(false);
  }, [path]);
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
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "/" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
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

  const nav = [
    { href: `/${lang}/shop`, label: h(lang, "सारा श्रृंगार", "Shop all") },
    { href: `/${lang}/shop?cat=poshak`, label: h(lang, "पोशाक", "Poshak") },
    { href: `/${lang}/leela/makhan-chori`, label: h(lang, "लीला संसार", "Leela worlds") },
    { href: `/${lang}/sajao`, label: h(lang, "3D सजाओ", "3D Sajao"), hot: true },
    { href: `/${lang}/about`, label: h(lang, "हमारी कहानी", "Our story") },
  ];

  return (
    <>
      <header className="top">
        <div className="top-in">
          <button className="icon-btn only-mobile" onClick={() => setMenu(true)} aria-label={h(lang, "Menu खोलें", "Open menu")} aria-expanded={menu}>
            <Svg d={Icon.menu} />
          </button>
          <Link href={`/${lang}`} className="logo">
            <BrandMark />
            <span>{name}</span>
          </Link>
          <nav className="top-nav" aria-label={h(lang, "मुख्य", "Main")}>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className={n.hot ? "hot" : ""} aria-current={path === n.href ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="top-act">
            <button className="icon-btn" onClick={() => setSearch(true)} aria-label={h(lang, "खोजें", "Search")}>
              <Svg d={Icon.search} />
            </button>
            <button className={"chip flute" + (music ? " on" : "")} onClick={toggle} aria-pressed={music} title={t.music}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                <path d="M3 18 L21 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
              </svg>
              <span>{t.music}</span>
              <i className={"eq" + (music ? " play" : "")} aria-hidden><b /><b /><b /></i>
            </button>
            <Link className="chip lang" href={`/${other}${rest}`} hrefLang={other} lang={other}>
              {other === "en" ? "EN" : "हिं"}
            </Link>
            <Link className="icon-btn count-btn hide-xs" href={`/${lang}/wishlist`} aria-label={`Wishlist (${wish.length})`}>
              <Svg d={Icon.heart} />
              {wish.length > 0 && <em>{wish.length}</em>}
            </Link>
            <button className="icon-btn count-btn" onClick={() => setCartOpen(true)} aria-label={`${t.cart} (${count})`}>
              <Svg d={Icon.bag} />
              {count > 0 && <em>{count}</em>}
            </button>
          </div>
        </div>
      </header>
      {menu && (
        <div className="overlay left" onClick={() => setMenu(false)}>
          <nav className="mmenu" aria-label={h(lang, "Menu", "Menu")} onClick={(e) => e.stopPropagation()}>
            <button className="x" onClick={() => setMenu(false)} aria-label={t.close}>×</button>
            <p className="logo"><BrandMark /> <span>{name}</span></p>
            {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
            <Link href={`/${lang}/wishlist`}>♡ Wishlist ({wish.length})</Link>
            <p className="mm-h">{h(lang, "श्रेणियाँ", "Categories")}</p>
            {categories.map((c) => (
              <Link key={c.id} href={`/${lang}/shop?cat=${c.id}`} className="mm-cat">
                <ProductArt kind={c.kind} colors={c.colors} className="ico" /> {tr(c.name, lang)}
              </Link>
            ))}
          </nav>
        </div>
      )}
      {search && <SearchOverlay onClose={() => setSearch(false)} />}
    </>
  );
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const { lang } = useStore();
  const router = useRouter();
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return products.filter((p) => (p.name.hi + " " + p.name.en + " " + p.category + " " + p.kind).toLowerCase().includes(s)).slice(0, 6);
  }, [q]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);
  const popular = [h(lang, "पोशाक", "poshak"), h(lang, "मुकुट", "mukut"), h(lang, "बांसुरी", "bansuri"), "Pichwai", h(lang, "मूर्ति", "murti")];
  return (
    <div className="overlay top-al" onClick={onClose}>
      <div className="search" role="dialog" aria-modal="true" aria-label={h(lang, "खोजें", "Search")} onClick={(e) => e.stopPropagation()}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onClose();
            router.push(`/${lang}/shop?q=${encodeURIComponent(q.trim())}`);
          }}
        >
          <Svg d={Icon.search} />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={h(lang, "पोशाक, मुकुट, मूर्ति खोजें…", "Search poshak, mukut, murti…")}
            aria-label={h(lang, "खोजें", "Search")}
          />
          <button type="button" className="x" onClick={onClose} aria-label="Esc">×</button>
        </form>
        {results.length > 0 ? (
          <ul className="sresults">
            {results.map((p) => (
              <li key={p.id}>
                <Link href={`/${lang}/product/${p.id}`} onClick={onClose}>
                  <Pic p={p} className="thumb" />
                  <span>{tr(p.name, lang)}</span>
                  <b>{inr(p.price)}</b>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="spopular">
            <p>{q ? h(lang, "कुछ नहीं मिला। ये आज़माएँ:", "Nothing found. Try:") : h(lang, "लोकप्रिय खोज:", "Popular:")}</p>
            {popular.map((x) => <button key={x} onClick={() => setQ(x)}>{x}</button>)}
          </div>
        )}
      </div>
    </div>
  );
}

export function ShipBar({ subtotal }: { subtotal: number }) {
  const { lang } = useStore();
  const left = FREE_SHIP_AT - subtotal;
  return (
    <div className="shipbar">
      <p>
        {left > 0
          ? h(lang, `${inr(left)} का और जोड़ें, shipping free हो जाएगी`, `Add ${inr(left)} more for free shipping`)
          : h(lang, "बधाई हो! आपकी shipping free है 🎉", "Yay! Your shipping is free 🎉")}
      </p>
      <i><b style={{ width: `${Math.min(100, (subtotal / FREE_SHIP_AT) * 100)}%` }} /></i>
    </div>
  );
}

export function lineName(l: { productId: string; setOf?: string[] }, lang: Locale) {
  return l.setOf
    ? h(lang, "श्रृंगार set: ", "Shringar set: ") + l.setOf.map((id) => tr(byId(id).name, lang)).join(" + ")
    : tr(byId(l.productId).name, lang);
}

function CartDrawer() {
  const { lang, t, lines, setQty, cartOpen, setCartOpen, subtotal } = useStore();
  useEffect(() => {
    if (!cartOpen) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [cartOpen, setCartOpen]);
  if (!cartOpen) return null;
  const ship = shippingFor(subtotal);
  return (
    <div className="overlay" onClick={() => setCartOpen(false)}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={t.cart} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h3>{t.cart}</h3>
          <button className="x" onClick={() => setCartOpen(false)} aria-label={t.close}>×</button>
        </div>
        {lines.length === 0 ? (
          <div className="empty">
            <p>{t.emptyCart}</p>
            <Link className="btn" href={`/${lang}/shop`} onClick={() => setCartOpen(false)}>{h(lang, "श्रृंगार देखें", "Browse shringar")}</Link>
          </div>
        ) : (
          <>
            <ShipBar subtotal={subtotal} />
            <ul className="lines">
              {lines.map((l) => {
                const p = byId(l.productId);
                return (
                  <li key={l.key}>
                    <Pic p={p} className="thumb" />
                    <div>
                      <p>{lineName(l, lang)}</p>
                      <small>{l.size ? `${t.size} ${l.size} · ` : ""}{inr(l.price)}</small>
                    </div>
                    <div className="qty">
                      <button onClick={() => setQty(l.key, l.qty - 1)} aria-label={h(lang, "एक कम करें", "Decrease")}>−</button>
                      <span>{l.qty}</span>
                      <button onClick={() => setQty(l.key, l.qty + 1)} aria-label={h(lang, "एक बढ़ाएँ", "Increase")}>+</button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <dl className="sum">
              <dt>{t.subtotal}</dt><dd>{inr(subtotal)}</dd>
              <dt>{h(lang, "Shipping", "Shipping")}</dt><dd>{ship ? inr(ship) : h(lang, "Free", "Free")}</dd>
              <dt>{t.codFee}</dt><dd>{inr(COD_FEE)}</dd>
              <dt className="tot">{t.total}</dt><dd className="tot">{inr(subtotal + ship + COD_FEE)}</dd>
            </dl>
            <Link className="btn wide" href={`/${lang}/checkout`} onClick={() => setCartOpen(false)}>{t.checkout}</Link>
            <Link className="link-under" href={`/${lang}/cart`} onClick={() => setCartOpen(false)}>{h(lang, "पूरा cart देखें", "View full cart")}</Link>
          </>
        )}
      </aside>
    </div>
  );
}

function Toast() {
  const { toast } = useStore();
  return (
    <div className={"toast" + (toast ? " show" : "")} role="status" aria-live="polite">
      {toast}
    </div>
  );
}

function Footer() {
  const { lang, t, brand, setBrand } = useStore();
  const name = brands.find((b) => b.id === brand)!.name[lang];
  const cols = [
    {
      h: h(lang, "खरीदारी", "Shop"),
      links: [
        ...categories.slice(0, 4).map((c) => ({ href: `/${lang}/shop?cat=${c.id}`, label: tr(c.name, lang) })),
        { href: `/${lang}/sajao`, label: h(lang, "3D सजाओ studio", "3D Sajao studio") },
      ],
    },
    {
      h: h(lang, "लीला संसार", "Leela worlds"),
      links: themes.map((th) => ({ href: `/${lang}/leela/${th.slug}`, label: tr(th.title, lang) })),
    },
    {
      h: h(lang, "मदद", "Help"),
      links: [
        { href: `/${lang}/policy/shipping`, label: h(lang, "Shipping और COD", "Shipping & COD") },
        { href: `/${lang}/policy/returns`, label: h(lang, "Return और साइज़ बदली", "Returns & size exchange") },
        { href: `/${lang}/policy/size-guide`, label: h(lang, "साइज़ guide", "Size guide") },
        { href: `/${lang}/policy/contact`, label: h(lang, "हमसे संपर्क", "Contact us") },
      ],
    },
    {
      h: h(lang, "कंपनी", "Company"),
      links: [
        { href: `/${lang}/about`, label: h(lang, "हमारी कहानी", "Our story") },
        { href: `/${lang}/policy/privacy`, label: "Privacy" },
        { href: `/${lang}/policy/terms`, label: h(lang, "नियम और शर्तें", "Terms") },
        { href: `/${lang}/policy/grievance`, label: h(lang, "शिकायत अधिकारी", "Grievance officer") },
        { href: `/${lang}/policy/credits`, label: "Photo credits" },
      ],
    },
  ];
  return (
    <footer className="foot">
      <div className="foot-mandala" aria-hidden />
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <p className="logo"><BrandMark /> <span>{name}</span></p>
            <p>{t.tagline}</p>
            <div className="pay">
              <span>COD</span><span>{h(lang, "WhatsApp पर confirm", "WhatsApp confirmed")}</span><span>{h(lang, "Prepaid: जल्द", "Prepaid: soon")}</span>
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.h} className="foot-col">
              <p className="foot-h">{c.h}</p>
              <ul>{c.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="foot-bottom">
          <div className="brand-preview" role="group" aria-label={t.brandPreview}>
            <span>{t.brandPreview}:</span>
            {brands.map((b) => (
              <button key={b.id} className={b.id === brand ? "on" : ""} onClick={() => setBrand(b.id)} aria-pressed={b.id === brand}>
                {b.name[lang]}
              </button>
            ))}
          </div>
          <p className="note">{t.footerNote} {t.sample} © 2027 {name}</p>
        </div>
      </div>
    </footer>
  );
}
