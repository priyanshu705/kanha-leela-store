"use client";
import { useState } from "react";
import { inr } from "@/lib/i18n";
import { COD_FEE } from "./Sections";
import { useStore } from "./store";

const STATES = ["Uttar Pradesh", "Delhi", "Rajasthan", "Madhya Pradesh", "Maharashtra", "Gujarat", "Haryana", "Bihar", "West Bengal", "Karnataka", "Tamil Nadu", "Telangana", "Punjab", "Uttarakhand", "Other"];

// Placeholder serviceability rule until the courier (Shiprocket) API is connected:
// Indian pincodes are 6 digits and never start with 0.
const pinValid = (p: string) => /^[1-9][0-9]{5}$/.test(p);
const phoneValid = (p: string) => /^[6-9][0-9]{9}$/.test(p.replace(/\D/g, "").slice(-10));

type Form = { name: string; phone: string; pincode: string; address: string; city: string; state: string; consent: boolean };

export function Checkout() {
  const { t, checkoutOpen, setCheckoutOpen, subtotal, lines, clear } = useStore();
  const [f, setF] = useState<Form>({ name: "", phone: "", pincode: "", address: "", city: "", state: "Uttar Pradesh", consent: false });
  const [touched, setTouched] = useState(false);
  const [orderNo, setOrderNo] = useState<string | null>(null);
  if (!checkoutOpen) return null;

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value });
  const err = {
    name: !f.name.trim() ? t.required : "",
    phone: !phoneValid(f.phone) ? t.phoneBad : "",
    pincode: !pinValid(f.pincode) ? t.pinBad : "",
    address: f.address.trim().length < 8 ? t.required : "",
    city: !f.city.trim() ? t.required : "",
    consent: !f.consent ? t.required : "",
  };
  const ok = Object.values(err).every((x) => !x);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!ok) return;
    const no = "YA" + Date.now().toString(36).toUpperCase().slice(-6);
    // TODO(backend): POST to /api/orders → Supabase `orders` with status "pending_confirmation",
    // then send the WhatsApp YES/NO confirmation template.
    try {
      const saved = JSON.parse(localStorage.getItem("kls-orders") || "[]");
      saved.push({ no, at: Date.now(), ...f, lines, subtotal, codFee: COD_FEE, status: "pending_confirmation" });
      localStorage.setItem("kls-orders", JSON.stringify(saved));
    } catch {}
    setOrderNo(no);
    clear();
  };

  const close = () => {
    setCheckoutOpen(false);
    setOrderNo(null);
    setTouched(false);
  };

  const field = (k: keyof typeof err, label: string, input: React.ReactNode) => (
    <label className={"field" + (touched && err[k] ? " bad" : "")}>
      <span>{label}</span>
      {input}
      {touched && err[k] && <em>{err[k]}</em>}
      {k === "pincode" && pinValid(f.pincode) && <small className="okk">{t.pinOk}</small>}
    </label>
  );

  return (
    <div className="overlay" onClick={close}>
      <div className="sheet checkout" role="dialog" aria-modal="true" aria-label={t.checkout} onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={close} aria-label={t.close}>×</button>
        {orderNo ? (
          <div className="done">
            <h3>{t.orderDone}</h3>
            <p>{t.orderDoneSub} <strong>{orderNo}</strong></p>
            <button className="btn" onClick={close}>{t.close}</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h3>{t.checkout}</h3>
            {field("name", t.name, <input id="co-name" value={f.name} onChange={set("name")} autoComplete="name" />)}
            {field("phone", t.phone, <input id="co-phone" value={f.phone} onChange={set("phone")} inputMode="numeric" autoComplete="tel-national" placeholder="98xxxxxxxx" />)}
            <div className="two">
              {field("pincode", t.pincode, <input id="co-pin" value={f.pincode} onChange={set("pincode")} inputMode="numeric" maxLength={6} autoComplete="postal-code" />)}
              {field("city", t.city, <input id="co-city" value={f.city} onChange={set("city")} autoComplete="address-level2" />)}
            </div>
            {field("address", t.address, <textarea id="co-addr" rows={3} value={f.address} onChange={set("address")} autoComplete="street-address" />)}
            <label className="field">
              <span>{t.state}</span>
              <select id="co-state" value={f.state} onChange={set("state")}>{STATES.map((s) => <option key={s}>{s}</option>)}</select>
            </label>
            <label className={"consent" + (touched && err.consent ? " bad" : "")}>
              <input id="co-consent" type="checkbox" checked={f.consent} onChange={set("consent")} /> {t.consent}
            </label>
            <dl className="sum">
              <dt>{t.subtotal}</dt><dd>{inr(subtotal)}</dd>
              <dt>{t.codFee}</dt><dd>{inr(COD_FEE)}</dd>
              <dt className="tot">{t.total}</dt><dd className="tot">{inr(subtotal + COD_FEE)}</dd>
            </dl>
            <button className="btn wide" type="submit" disabled={lines.length === 0}>{t.placeOrder}</button>
          </form>
        )}
      </div>
    </div>
  );
}
