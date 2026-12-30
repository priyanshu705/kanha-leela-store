"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { badges, byId, categories, has3D, photoPage, photos, products, type Product } from "@/lib/catalog";
import { FREE_SHIP_AT, h, inr, tr } from "@/lib/i18n";
import { ProductArt } from "./arts";
import { useStore } from "./store";
import { Viewer3D } from "./three/Lazy3D";
import { Heart, off, Pic, ProductCard, ratingFor, Stars } from "./ui";

export const SIZE_CHART = [
  { s: "0", in: "2–2.5", cm: "5–6.5" },
  { s: "1", in: "2.5–3", cm: "6.5–7.5" },
  { s: "2", in: "3–3.5", cm: "7.5–9" },
  { s: "3", in: "3.5–4.5", cm: "9–11.5" },
  { s: "4", in: "4.5–5.5", cm: "11.5–14" },
  { s: "5", in: "5.5–6.5", cm: "14–16.5" },
  { s: "6", in: "6.5–7.5", cm: "16.5–19" },
];

export function SizeTable() {
  const { lang } = useStore();
  return (
    <table className="size-table">
      <caption>{h(lang, "Laddu Gopal की ऊँचाई: आधार से सिर तक, मुकुट छोड़कर", "Laddu Gopal height: base to head, crown excluded")}</caption>
      <thead><tr><th>{h(lang, "साइज़", "Size")}</th><th>{h(lang, "इंच", "Inches")}</th><th>{h(lang, "सेमी", "cm")}</th></tr></thead>
      <tbody>{SIZE_CHART.map((r) => <tr key={r.s}><td>{r.s}</td><td>{r.in}&quot;</td><td>{r.cm}</td></tr>)}</tbody>
    </table>
  );
}

const sampleReviews = [
  { n: "Kavita S.", r: 5, hi: "रंग बिल्कुल photo जैसा है, सिलाई साफ़।", en: "The colour is exactly like the photo, neat stitching." },
  { n: "Amit P.", r: 4, hi: "साइज़ 3 सही बैठा। Delivery 5 दिन में आई।", en: "Size 3 fit well. Delivered in 5 days." },
  { n: "Neha G.", r: 5, hi: "WhatsApp पर order confirm किया, बहुत अच्छा अनुभव।", en: "They confirmed on WhatsApp, lovely experience." },
];

export function ProductDetail({ p }: { p: Product }) {
  const { lang, t, add, say, setCartOpen } = useStore();
  const router = useRouter();
  const [size, setSize] = useState<string | undefined>(p.sizes?.[Math.min(2, (p.sizes?.length ?? 1) - 1)]);
  const [qty, setQty] = useState(1);
  const [view, setView] = useState<"photo" | "art" | "3d">(p.photo ? "photo" : has3D(p.kind) ? "3d" : "art");
  const [pin, setPin] = useState("");
  const [pinMsg, setPinMsg] = useState<string | null>(null);
  const [chart, setChart] = useState(false);
  const cat = categories.find((c) => c.id === p.category)!;
  const r = ratingFor(p.id);
  const related = products.filter((x) => x.id !== p.id && (x.category === p.category || x.collections?.some((c) => p.collections?.includes(c)))).slice(0, 4);
  const pairs = ["mukut-morpankh", "mala-vaijayanti", "bansuri-chandan"].filter((id) => id !== p.id).map(byId);

  const addNow = (go?: boolean) => {
    add({ productId: p.id, size, price: p.price, qty });
    say(h(lang, "Cart में जुड़ गया ✓", "Added to cart ✓"));
    if (go) router.push(`/${lang}/checkout`);
    else setCartOpen(true);
  };

  const art = <ProductArt kind={p.kind} colors={p.colors} />;

  return (
    <div className="wrap pdp">
      <nav className="crumbs" aria-label="breadcrumb">
        <Link href={`/${lang}`}>Home</Link> / <Link href={`/${lang}/shop?cat=${cat.id}`}>{tr(cat.name, lang)}</Link> / <span>{tr(p.name, lang)}</span>
      </nav>
      <div className="pdp-grid">
        <div className="gallery">
          <div className="g-main">
            {p.badge && <span className={"badge b-" + p.badge}>{tr(badges[p.badge], lang)}</span>}
            <Heart id={p.id} className="g-heart" />
            {view === "3d" ? (
              <Viewer3D kind={p.kind} colors={p.colors} fallback={<div className="g-art">{art}</div>} label={h(lang, `${tr(p.name, lang)} का 3D model, घुमाने के लिए खींचें`, `3D model of ${tr(p.name, lang)}, drag to turn`)} />
            ) : view === "photo" ? (
              <Pic p={p} className="g-photo" eager />
            ) : (
              <div className="g-art">{art}</div>
            )}
            {view === "3d" && <p className="drag-hint">{h(lang, "उंगली से घुमाएँ · pinch से zoom", "Drag to turn · pinch to zoom")}</p>}
          </div>
          <div className="g-thumbs" role="tablist">
            {p.photo && (
              <button role="tab" aria-selected={view === "photo"} className={view === "photo" ? "on" : ""} onClick={() => setView("photo")}>
                <Pic p={p} />
              </button>
            )}
            {has3D(p.kind) && (
              <button role="tab" aria-selected={view === "3d"} className={view === "3d" ? "on" : ""} onClick={() => setView("3d")}>
                <span className="g3d">3D</span>
              </button>
            )}
            <button role="tab" aria-selected={view === "art"} className={view === "art" ? "on" : ""} onClick={() => setView("art")}>
              <ProductArt kind={p.kind} colors={p.colors} />
            </button>
            {!p.photo && (
              <button role="tab" aria-selected={false} onClick={() => setView("art")} className="ph">
                <span>{h(lang, "असली photo जल्द", "Real photo soon")}</span>
              </button>
            )}
          </div>
          {p.photo && view === "photo" && (
            <p className="credit">
              {h(lang, "प्रतिनिधि photo", "Representative photo")}: <a href={photoPage(p.photo)} target="_blank" rel="noopener noreferrer">{photos[p.photo].author}</a>, {photos[p.photo].license}, Wikimedia Commons
            </p>
          )}
        </div>

        <div className="buy">
          <h1>{tr(p.name, lang)}</h1>
          <a href="#reviews" className="rating-link"><Stars value={r.value} count={r.count} /> <span>{r.value.toFixed(1)}</span></a>
          <p className="price big">
            {inr(p.price)} {p.mrp && <><s>{inr(p.mrp)}</s> <b className="off">{off(p)}% off</b></>}
          </p>
          <p className="tax">{h(lang, "सभी टैक्स शामिल", "Inclusive of all taxes")} · {h(lang, `₹${FREE_SHIP_AT}+ पर free shipping`, `Free shipping on ₹${FREE_SHIP_AT}+`)}</p>
          <p className="desc">{tr(p.desc, lang)}</p>

          {p.sizes && (
            <fieldset className="sizes">
              <legend>
                {t.size}: <b>{size}</b>
                <button type="button" className="link-under" onClick={() => setChart((v) => !v)}>{h(lang, "साइज़ chart", "Size chart")}</button>
              </legend>
              {p.sizes.map((s) => (
                <button key={s} type="button" className={s === size ? "on" : ""} onClick={() => setSize(s)} aria-pressed={s === size}>{s}</button>
              ))}
              {chart && <SizeTable />}
            </fieldset>
          )}

          <div className="buy-row">
            <div className="qty big" aria-label={h(lang, "मात्रा", "Quantity")}>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="−">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label="+">+</button>
            </div>
            <button className="btn alt" onClick={() => addNow()}>{t.addToCart}</button>
          </div>
          <button className="btn wide" onClick={() => addNow(true)}>{h(lang, "अभी खरीदें · Cash on Delivery", "Buy now · Cash on Delivery")}</button>

          <form
            className="pin"
            onSubmit={(e) => {
              e.preventDefault();
              setPinMsg(/^[1-9]\d{5}$/.test(pin) ? t.pinOk : t.pinBad);
            }}
          >
            <label htmlFor="pdp-pin">{h(lang, "Delivery कब तक? Pincode डालें", "When will it arrive? Enter pincode")}</label>
            <div>
              <input id="pdp-pin" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" placeholder="281121" />
              <button className="chip dark" type="submit">{h(lang, "जाँचें", "Check")}</button>
            </div>
            {pinMsg && <small className={pinMsg === t.pinOk ? "okk" : "bad"}>{pinMsg}</small>}
          </form>

          <ul className="perks">
            <li><b>COD</b>{h(lang, "घर पर पैसे दें", "Pay at your door")}</li>
            <li><b>7</b>{h(lang, "दिन साइज़ बदली", "day size exchange")}</li>
            <li><b>✋</b>{h(lang, "हाथ का काम", "Handmade")}</li>
          </ul>

          <details open>
            <summary>{h(lang, "ख़ासियत", "Highlights")}</summary>
            <ul className="ticks">{p.details.map((d) => <li key={d.en}>{tr(d, lang)}</li>)}</ul>
          </details>
          <details>
            <summary>{h(lang, "Shipping और COD", "Shipping & COD")}</summary>
            <p>{h(lang, "2–3 दिन में dispatch, 4–7 दिन में delivery। Order के बाद हम WhatsApp पर confirm करते हैं। COD शुल्क ₹49।", "Dispatch in 2–3 days, delivery in 4–7 days. We confirm every order on WhatsApp. COD fee ₹49.")}</p>
          </details>
          <details>
            <summary>{h(lang, "Return और बदली", "Returns & exchange")}</summary>
            <p>{h(lang, "बिना इस्तेमाल की पोशाक का साइज़ 7 दिन में बदल सकते हैं। मूर्ति टूटी मिले तो unboxing video भेजें, हम नई भेजेंगे।", "Unused poshak can be exchanged for another size within 7 days. If a murti arrives damaged, send the unboxing video and we will replace it.")}</p>
          </details>
        </div>
      </div>

      {p.category === "poshak" && (
        <section className="band pairs">
          <h2>{h(lang, "पूरा श्रृंगार करें", "Complete the shringar")}</h2>
          <div className="pair-row">
            <div className="pair"><Pic p={p} /><small>{tr(p.name, lang)}</small></div>
            {pairs.map((x) => (
              <Link key={x.id} className="pair" href={`/${lang}/product/${x.id}`}><span className="plus">+</span><Pic p={x} /><small>{tr(x.name, lang)}</small></Link>
            ))}
            <div className="pair-cta">
              <p>{h(lang, "Set में 10% छूट", "10% off as a set")}</p>
              <Link className="btn small" href={`/${lang}/sajao`}>{h(lang, "3D में set बनाएँ", "Build the set in 3D")}</Link>
            </div>
          </div>
        </section>
      )}

      <section className="band" id="reviews">
        <h2>{h(lang, "Reviews", "Reviews")} <small className="muted">({h(lang, "sample", "sample")})</small></h2>
        <div className="rev-sum">
          <p className="big-r">{r.value.toFixed(1)}</p>
          <div><Stars value={r.value} /><small>{r.count} {h(lang, "ratings", "ratings")}</small></div>
        </div>
        <div className="rev-grid">
          {sampleReviews.map((x) => (
            <figure className="rev" key={x.n}>
              <Stars value={x.r} />
              <blockquote>{h(lang, x.hi, x.en)}</blockquote>
              <figcaption><b>{x.n}</b> · <small>{h(lang, "Verified खरीदार", "Verified buyer")}</small></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="band">
          <h2>{h(lang, "आपको यह भी पसंद आएगा", "You may also like")}</h2>
          <div className="grid">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
        </section>
      )}

      <div className="sticky-buy only-mobile">
        <div><b>{inr(p.price)}</b>{size && <small>{t.size} {size}</small>}</div>
        <button className="btn" onClick={() => addNow()}>{t.addToCart}</button>
      </div>
    </div>
  );
}
