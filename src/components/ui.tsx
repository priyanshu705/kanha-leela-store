"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { badges, photoSrc, type Product } from "@/lib/catalog";
import { h, inr, tr } from "@/lib/i18n";
import { ProductArt } from "./arts";
import { useStore } from "./store";

/** Real photo when we have one, otherwise the product illustration. */
export function Pic({ p, className, eager }: { p: Product; className?: string; eager?: boolean }) {
  if (p.photo)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={photoSrc(p.photo)} alt="" className={"pic " + (className ?? "")} loading={eager ? "eager" : "lazy"} decoding="async" />;
  return <ProductArt kind={p.kind} colors={p.colors} className={className} />;
}

/** CSS 3D tilt that follows the pointer. No WebGL, so it is cheap enough for every card. */
export function Tilt({ children, className, max = 10 }: { children: React.ReactNode; className?: string; max?: number }) {
  const el = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !el.current) return;
    const r = el.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.current.style.setProperty("--rx", `${-y * max}deg`);
    el.current.style.setProperty("--ry", `${x * max}deg`);
    el.current.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.current.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => {
    el.current?.style.setProperty("--rx", "0deg");
    el.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <div ref={el} className={"tilt " + (className ?? "")} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}

export function Heart({ id, className }: { id: string; className?: string }) {
  const { lang, wish, toggleWish, say } = useStore();
  const on = wish.includes(id);
  return (
    <button
      type="button"
      className={"heart" + (on ? " on" : "") + " " + (className ?? "")}
      aria-pressed={on}
      aria-label={h(lang, on ? "Wishlist से हटाएँ" : "Wishlist में डालें", on ? "Remove from wishlist" : "Add to wishlist")}
      onClick={(e) => {
        e.preventDefault();
        toggleWish(id);
        say(on ? h(lang, "Wishlist से हटाया", "Removed from wishlist") : h(lang, "Wishlist में जुड़ा ♡", "Saved to wishlist ♡"));
      }}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
        <path d="M12 20.5 C5 15.5 2.5 12 2.5 8.6 A4.6 4.6 0 0 1 12 6.4 A4.6 4.6 0 0 1 21.5 8.6 C21.5 12 19 15.5 12 20.5Z" />
      </svg>
    </button>
  );
}

export function Stars({ value, count }: { value: number; count?: number }) {
  return (
    <span className="stars" aria-label={`${value} / 5`}>
      <span className="stars-on" style={{ width: `${(value / 5) * 100}%` }}>★★★★★</span>
      <span className="stars-off">★★★★★</span>
      {count !== undefined && <small>({count})</small>}
    </span>
  );
}

/** Deterministic sample rating so the demo looks lived-in. Replace with real reviews. */
export const ratingFor = (id: string) => {
  let n = 0;
  for (const c of id) n = (n * 31 + c.charCodeAt(0)) % 997;
  return { value: 4.3 + (n % 7) / 10, count: 24 + (n % 180) };
};

export const off = (p: Product) => (p.mrp ? Math.round((1 - p.price / p.mrp) * 100) : 0);

export function ProductCard({ p, n }: { p: Product; n?: number }) {
  const { lang, t, add, openSheet, say } = useStore();
  const [done, setDone] = useState(false);
  const href = `/${lang}/product/${p.id}`;
  const r = ratingFor(p.id);
  return (
    <article className="card">
      <Tilt className="card-tilt">
        <Link href={href} className={"card-art" + (p.photo ? " has-photo" : "")} aria-label={tr(p.name, lang)}>
          {n !== undefined && <span className="num">{n}</span>}
          {p.badge && <span className={"badge b-" + p.badge}>{tr(badges[p.badge], lang)}</span>}
          <Pic p={p} />
          <span className="glare" aria-hidden />
        </Link>
        <Heart id={p.id} className="card-heart" />
      </Tilt>
      <Link href={href} className="card-name">
        <h3>{tr(p.name, lang)}</h3>
      </Link>
      <Stars value={r.value} count={r.count} />
      <p className="price">
        {inr(p.price)} {p.mrp && <><s>{inr(p.mrp)}</s> <b className="off">{off(p)}% off</b></>}
      </p>
      <button
        className="btn small"
        onClick={() => {
          if (p.sizes) return openSheet(p.id);
          add({ productId: p.id, price: p.price });
          setDone(true);
          say(h(lang, "Cart में जुड़ गया ✓", "Added to cart ✓"));
          setTimeout(() => setDone(false), 1400);
        }}
      >
        {done ? t.added + " ✓" : p.sizes ? h(lang, "साइज़ चुनें", "Choose size") : t.addToCart}
      </button>
    </article>
  );
}

export function SectionHead({ kicker, title, sub, action }: { kicker?: string; title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="shead">
      <div>
        {kicker && <p className="eyebrow">{kicker}</p>}
        <h2>{title}</h2>
        {sub && <p className="sub">{sub}</p>}
      </div>
      {action}
    </div>
  );
}
