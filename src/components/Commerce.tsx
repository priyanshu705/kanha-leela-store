"use client";
// 3D Sajao studio, cart page, checkout and wishlist.
import Link from "next/link";
import { useState } from "react";
import { byId, products } from "@/lib/catalog";
import { COD_FEE, h, inr, shippingFor, tr } from "@/lib/i18n";
import { KanhaFigure, ProductArt } from "./arts";
import { lineName, ShipBar } from "./Shell";
import { useStore } from "./store";
import { Sajao3D } from "./three/Lazy3D";
import { Pic, ProductCard } from "./ui";

const poshaks = products.filter((p) => p.category === "poshak");
const mukuts = products.filter((p) => p.kind === "mukut");
const SIZES = ["0", "1", "2", "3", "4", "5", "6"];

export function SajaoStudio() {
  const { lang, t, add, setCartOpen, say } = useStore();
  const [po, setPo] = useState(poshaks[0].id);
  const [mu, setMu] = useState(mukuts[0].id);
  const [mala, setMala] = useState(true);
  const [ban, setBan] = useState(true);
  const [size, setSize] = useState("2");
  const ids = [po, mu, ...(mala ? ["mala-vaijayanti"] : []), ...(ban ? ["bansuri-chandan"] : [])];
  const full = ids.reduce((s, id) => s + byId(id).price, 0);
  const price = Math.round(full * 0.9);
  const look = { poshak: byId(po).colors, mukut: byId(mu).colors, mala, bansuri: ban };

  return (
    <div className="studio">
      <div className="studio-stage">
        <Sajao3D look={look} fallback={<KanhaFigure look={look} className="kanha" />} label={h(lang, "आपके सजाए Laddu Gopal का 3D preview", "3D preview of your Laddu Gopal")} />
        <p className="drag-hint">{h(lang, "घुमाएँ · zoom करें", "Drag to turn · pinch to zoom")}</p>
      </div>
      <div className="studio-panel">
        <nav className="crumbs"><Link href={`/${lang}`}>Home</Link> / <span>3D Sajao</span></nav>
        <h1 className="page-h">{t.sajao}</h1>
        <p className="sub">{t.sajaoSub}</p>

        <fieldset className="pick">
          <legend><b>1</b> {t.poshak}</legend>
          {poshaks.map((p) => (
            <button key={p.id} className={"sw" + (p.id === po ? " on" : "")} onClick={() => setPo(p.id)} aria-pressed={p.id === po}>
              <i style={{ background: `linear-gradient(135deg, ${p.colors[0]} 60%, ${p.colors[1]} 60%)` }} />
              <span>{tr(p.name, lang)}<small>{inr(p.price)}</small></span>
            </button>
          ))}
        </fieldset>
        <fieldset className="pick">
          <legend><b>2</b> {t.mukut}</legend>
          {mukuts.map((p) => (
            <button key={p.id} className={"sw" + (p.id === mu ? " on" : "")} onClick={() => setMu(p.id)} aria-pressed={p.id === mu}>
              <i style={{ background: `linear-gradient(135deg, ${p.colors[0]} 60%, ${p.colors[1]} 60%)` }} />
              <span>{tr(p.name, lang)}<small>{inr(p.price)}</small></span>
            </button>
          ))}
        </fieldset>
        <fieldset className="pick">
          <legend><b>3</b> {h(lang, "श्रृंगार", "Shringar")}</legend>
          <label className={"toggle" + (mala ? " on" : "")}>
            <input type="checkbox" checked={mala} onChange={(e) => setMala(e.target.checked)} />
            <ProductArt kind="mala" colors={byId("mala-vaijayanti").colors} className="ico" /> {tr(byId("mala-vaijayanti").name, lang)} <small>{inr(199)}</small>
          </label>
          <label className={"toggle" + (ban ? " on" : "")}>
            <input type="checkbox" checked={ban} onChange={(e) => setBan(e.target.checked)} />
            <ProductArt kind="bansuri" colors={byId("bansuri-chandan").colors} className="ico" /> {tr(byId("bansuri-chandan").name, lang)} <small>{inr(149)}</small>
          </label>
        </fieldset>
        <fieldset className="sizes">
          <legend><b className="stepn">4</b> {t.size}</legend>
          {SIZES.map((s) => (
            <button key={s} type="button" className={s === size ? "on" : ""} onClick={() => setSize(s)} aria-pressed={s === size}>{s}</button>
          ))}
          <small>{t.sizeHint} · <Link className="link-under" href={`/${lang}/policy/size-guide`}>{h(lang, "chart", "chart")}</Link></small>
        </fieldset>

        <div className="studio-total">
          <div>
            <p className="price big">{inr(price)} <s>{inr(full)}</s></p>
            <small>{h(lang, `Set पर ${inr(full - price)} की बचत`, `You save ${inr(full - price)} on the set`)}</small>
          </div>
          <button
            className="btn"
            onClick={() => {
              add({ productId: po, setOf: ids, size, price });
              say(h(lang, "पूरा set cart में ✓", "Full set added ✓"));
              setCartOpen(true);
            }}
          >
            {t.addSet}
          </button>
        </div>
      </div>
    </div>
  );
}

export function CartPage() {
  const { lang, t, lines, setQty, subtotal } = useStore();
  const ship = shippingFor(subtotal);
  if (!lines.length)
    return (
      <div className="wrap empty-page">
        <h1 className="page-h">{t.cart}</h1>
        <p>{t.emptyCart}</p>
        <Link className="btn" href={`/${lang}/shop`}>{h(lang, "श्रृंगार देखें", "Browse shringar")}</Link>
      </div>
    );
  return (
    <div className="wrap cart-page">
      <h1 className="page-h">{t.cart} <small className="muted">({lines.length})</small></h1>
      <div className="cart-grid">
        <div>
          <ShipBar subtotal={subtotal} />
          <ul className="lines big">
            {lines.map((l) => {
              const p = byId(l.productId);
              return (
                <li key={l.key}>
                  <Link href={`/${lang}/product/${p.id}`}><Pic p={p} className="thumb" /></Link>
                  <div>
                    <p>{lineName(l, lang)}</p>
                    <small>{l.size ? `${t.size} ${l.size} · ` : ""}{inr(l.price)}</small>
                    <button className="link-under small" onClick={() => setQty(l.key, 0)}>{h(lang, "हटाएँ", "Remove")}</button>
                  </div>
                  <div className="qty">
                    <button onClick={() => setQty(l.key, l.qty - 1)} aria-label="−">−</button>
                    <span>{l.qty}</span>
                    <button onClick={() => setQty(l.key, l.qty + 1)} aria-label="+">+</button>
                  </div>
                  <b className="line-tot">{inr(l.qty * l.price)}</b>
                </li>
              );
            })}
          </ul>
        </div>
        <aside className="summary">
          <h2>{h(lang, "Order सारांश", "Order summary")}</h2>
          <dl className="sum">
            <dt>{t.subtotal}</dt><dd>{inr(subtotal)}</dd>
            <dt>Shipping</dt><dd>{ship ? inr(ship) : "Free"}</dd>
            <dt>{t.codFee}</dt><dd>{inr(COD_FEE)}</dd>
            <dt className="tot">{t.total}</dt><dd className="tot">{inr(subtotal + ship + COD_FEE)}</dd>
          </dl>
          <Link className="btn wide" href={`/${lang}/checkout`}>{h(lang, "Checkout करें", "Checkout")}</Link>
          <p className="note">{h(lang, "Prepaid (UPI) जल्द आ रहा है, ₹49 COD शुल्क बचेगा।", "Prepaid (UPI) coming soon, which will save the ₹49 COD fee.")}</p>
        </aside>
      </div>
    </div>
  );
}

const STATES = ["Uttar Pradesh", "Delhi", "Rajasthan", "Madhya Pradesh", "Maharashtra", "Gujarat", "Haryana", "Bihar", "West Bengal", "Karnataka", "Tamil Nadu", "Telangana", "Punjab", "Uttarakhand", "Other"];
// Placeholder serviceability rule until the courier (Shiprocket) API is connected.
const pinValid = (p: string) => /^[1-9][0-9]{5}$/.test(p);
const phoneValid = (p: string) => /^[6-9][0-9]{9}$/.test(p.replace(/\D/g, "").slice(-10));
type Form = { name: string; phone: string; pincode: string; address: string; city: string; state: string; consent: boolean };

export function CheckoutPage() {
  const { lang, t, subtotal, lines, clear } = useStore();
  const [f, setF] = useState<Form>({ name: "", phone: "", pincode: "", address: "", city: "", state: "Uttar Pradesh", consent: false });
  const [step, setStep] = useState<1 | 2>(1);
  const [touched, setTouched] = useState(false);
  const [order, setOrder] = useState<{ no: string; total: number } | null>(null);
  const ship = shippingFor(subtotal);
  const total = subtotal + ship + COD_FEE;

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value });
  const err = {
    name: !f.name.trim() ? t.required : "",
    phone: !phoneValid(f.phone) ? t.phoneBad : "",
    pincode: !pinValid(f.pincode) ? t.pinBad : "",
    address: f.address.trim().length < 8 ? t.required : "",
    city: !f.city.trim() ? t.required : "",
  };
  const ok = Object.values(err).every((x) => !x);

  if (order)
    return (
      <div className="wrap done-page">
        <div className="done-badge" aria-hidden>🪔</div>
        <h1 className="page-h">{t.orderDone}</h1>
        <p>{t.orderDoneSub} <strong>{order.no}</strong></p>
        <p className="muted">{h(lang, `देय राशि ${inr(order.total)}, delivery पर cash या UPI से।`, `Amount ${inr(order.total)}, payable in cash or UPI on delivery.`)}</p>
        <ol className="timeline">
          <li className="on">{h(lang, "Order मिला", "Order received")}</li>
          <li>{h(lang, "WhatsApp पर confirm", "Confirmed on WhatsApp")}</li>
          <li>{h(lang, "Dispatch (2–3 दिन)", "Dispatched (2–3 days)")}</li>
          <li>{h(lang, "Delivery (4–7 दिन)", "Delivered (4–7 days)")}</li>
        </ol>
        <Link className="btn" href={`/${lang}/shop`}>{h(lang, "और खरीदारी करें", "Continue shopping")}</Link>
      </div>
    );

  if (!lines.length)
    return (
      <div className="wrap empty-page">
        <h1 className="page-h">{h(lang, "Checkout", "Checkout")}</h1>
        <p>{t.emptyCart}</p>
        <Link className="btn" href={`/${lang}/shop`}>{h(lang, "श्रृंगार देखें", "Browse shringar")}</Link>
      </div>
    );

  const field = (k: keyof typeof err, label: string, input: React.ReactNode) => (
    <label className={"field" + (touched && err[k] ? " bad" : "")}>
      <span>{label}</span>
      {input}
      {touched && err[k] && <em>{err[k]}</em>}
      {k === "pincode" && pinValid(f.pincode) && <small className="okk">{t.pinOk}</small>}
    </label>
  );

  const place = () => {
    if (!f.consent) return setTouched(true);
    const no = "YA" + Date.now().toString(36).toUpperCase().slice(-6);
    // TODO(backend): POST /api/orders → Supabase `orders` (status "pending_confirmation"),
    // then send the WhatsApp YES/NO confirmation template before dispatch.
    try {
      const saved = JSON.parse(localStorage.getItem("kls-orders") || "[]");
      saved.push({ no, at: Date.now(), ...f, lines, subtotal, ship, codFee: COD_FEE, status: "pending_confirmation" });
      localStorage.setItem("kls-orders", JSON.stringify(saved));
    } catch {}
    setOrder({ no, total });
    clear();
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="wrap co-page">
      <h1 className="page-h">{h(lang, "Checkout", "Checkout")}</h1>
      <ol className="co-steps">
        <li className={step === 1 ? "on" : "did"}><b>1</b>{h(lang, "पता", "Address")}</li>
        <li className={step === 2 ? "on" : ""}><b>2</b>{h(lang, "Review और COD", "Review & COD")}</li>
      </ol>
      <div className="cart-grid">
        <div className="co-main">
          {step === 1 ? (
            <form
              className="co-form"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                setTouched(true);
                if (ok) {
                  setTouched(false);
                  setStep(2);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              {field("name", t.name, <input id="co-name" value={f.name} onChange={set("name")} autoComplete="name" />)}
              {field("phone", t.phone + h(lang, " (WhatsApp)", " (WhatsApp)"), <input id="co-phone" value={f.phone} onChange={set("phone")} inputMode="numeric" autoComplete="tel-national" placeholder="98xxxxxxxx" />)}
              <div className="two">
                {field("pincode", t.pincode, <input id="co-pin" value={f.pincode} onChange={set("pincode")} inputMode="numeric" maxLength={6} autoComplete="postal-code" />)}
                {field("city", t.city, <input id="co-city" value={f.city} onChange={set("city")} autoComplete="address-level2" />)}
              </div>
              {field("address", t.address, <textarea id="co-addr" rows={3} value={f.address} onChange={set("address")} autoComplete="street-address" />)}
              <label className="field">
                <span>{t.state}</span>
                <select id="co-state" value={f.state} onChange={set("state")}>{STATES.map((s) => <option key={s}>{s}</option>)}</select>
              </label>
              <button className="btn wide" type="submit">{h(lang, "आगे बढ़ें", "Continue")}</button>
            </form>
          ) : (
            <div className="co-review">
              <div className="addr-card">
                <div>
                  <p className="muted">{h(lang, "Delivery पता", "Deliver to")}</p>
                  <p><b>{f.name}</b> · {f.phone}</p>
                  <p>{f.address}, {f.city}, {f.state} {f.pincode}</p>
                </div>
                <button className="link-under" onClick={() => setStep(1)}>{h(lang, "बदलें", "Change")}</button>
              </div>
              <div className="pay-opt on">
                <input type="radio" checked readOnly id="pm-cod" />
                <label htmlFor="pm-cod">
                  <b>Cash on Delivery</b>
                  <small>{h(lang, "Delivery पर cash या UPI से दें · ₹49 शुल्क", "Pay cash or UPI at delivery · ₹49 fee")}</small>
                </label>
              </div>
              <div className="pay-opt off" aria-disabled>
                <input type="radio" disabled id="pm-upi" />
                <label htmlFor="pm-upi"><b>UPI / Card</b><small>{h(lang, "जल्द आ रहा है", "Coming soon")}</small></label>
              </div>
              <label className={"consent" + (touched && !f.consent ? " bad" : "")}>
                <input id="co-consent" type="checkbox" checked={f.consent} onChange={set("consent")} /> {t.consent}
              </label>
              <button className="btn wide" onClick={place}>{t.placeOrder} · {inr(total)}</button>
              <p className="note">{h(lang, "Order के बाद हम WhatsApp पर YES/NO से confirm करेंगे, उसके बाद ही dispatch होगा।", "After you order we confirm on WhatsApp with YES/NO, and dispatch only after that.")}</p>
            </div>
          )}
        </div>
        <aside className="summary">
          <h2>{h(lang, "आपका order", "Your order")}</h2>
          <ul className="lines">
            {lines.map((l) => {
              const p = byId(l.productId);
              return (
                <li key={l.key}>
                  <Pic p={p} className="thumb" />
                  <div><p>{lineName(l, lang)}</p><small>{l.size ? `${t.size} ${l.size} · ` : ""}× {l.qty}</small></div>
                  <b>{inr(l.qty * l.price)}</b>
                </li>
              );
            })}
          </ul>
          <dl className="sum">
            <dt>{t.subtotal}</dt><dd>{inr(subtotal)}</dd>
            <dt>Shipping</dt><dd>{ship ? inr(ship) : "Free"}</dd>
            <dt>{t.codFee}</dt><dd>{inr(COD_FEE)}</dd>
            <dt className="tot">{t.total}</dt><dd className="tot">{inr(total)}</dd>
          </dl>
        </aside>
      </div>
    </div>
  );
}

export function WishlistPage() {
  const { lang, wish } = useStore();
  const list = wish.map(byId);
  return (
    <div className="wrap wish-page">
      <h1 className="page-h">Wishlist <small className="muted">({list.length})</small></h1>
      {list.length ? (
        <div className="grid">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      ) : (
        <div className="empty-page">
          <p>{h(lang, "अभी कुछ नहीं सहेजा। पसंद की चीज़ पर ♡ दबाएँ।", "Nothing saved yet. Tap ♡ on anything you like.")}</p>
          <Link className="btn" href={`/${lang}/shop`}>{h(lang, "श्रृंगार देखें", "Browse shringar")}</Link>
        </div>
      )}
    </div>
  );
}
