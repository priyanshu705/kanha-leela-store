"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { BrandId, Dict, Locale } from "@/lib/i18n";
import { findProduct } from "@/lib/catalog";

export type Line = { key: string; productId: string; size?: string; qty: number; price: number; setOf?: string[]; note?: string };

type Store = {
  lang: Locale;
  t: Dict;
  lines: Line[];
  add: (l: Omit<Line, "key" | "qty"> & { qty?: number }) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  cartOpen: boolean;
  setCartOpen: (o: boolean) => void;
  wish: string[];
  toggleWish: (id: string) => void;
  brand: BrandId;
  setBrand: (b: BrandId) => void;
  sheet: string | null;
  openSheet: (id: string | null) => void;
  toast: string | null;
  say: (msg: string) => void;
};

const Ctx = createContext<Store | null>(null);
export const useStore = () => useContext(Ctx)!;

const read = <T,>(k: string, d: T): T => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : d;
  } catch {
    return d;
  }
};
const write = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

export function StoreProvider({ lang, t, children }: { lang: Locale; t: Dict; children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [wish, setWish] = useState<string[]>([]);
  const [brand, setBrandState] = useState<BrandId>("yashoda");
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [sheet, openSheet] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    // Restore saved cart, wishlist and brand preview after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLines(read<Line[]>("kls-cart", []).filter((l) => findProduct(l.productId)));
    setWish(read<string[]>("kls-wish", []).filter((id) => findProduct(id)));
    setBrandState(read<BrandId>("kls-brand", "yashoda"));
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) write("kls-cart", lines);
  }, [lines, ready]);
  useEffect(() => {
    if (ready) write("kls-wish", wish);
  }, [wish, ready]);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  const add: Store["add"] = useCallback((l) => {
    const key = l.setOf ? "set-" + l.setOf.join("+") + "-" + (l.size ?? "") : l.productId + "-" + (l.size ?? "");
    setLines((cur) => {
      const f = cur.find((x) => x.key === key);
      if (f) return cur.map((x) => (x.key === key ? { ...x, qty: x.qty + (l.qty ?? 1) } : x));
      return [...cur, { ...l, key, qty: l.qty ?? 1 }];
    });
  }, []);
  const setQty = useCallback((key: string, qty: number) => {
    setLines((cur) => (qty <= 0 ? cur.filter((x) => x.key !== key) : cur.map((x) => (x.key === key ? { ...x, qty } : x))));
  }, []);
  const toggleWish = useCallback((id: string) => {
    setWish((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  }, []);
  const setBrand = useCallback((b: BrandId) => {
    setBrandState(b);
    write("kls-brand", b);
  }, []);

  const value = useMemo<Store>(
    () => ({
      lang, t, lines, add, setQty,
      clear: () => setLines([]),
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal: lines.reduce((s, l) => s + l.qty * l.price, 0),
      cartOpen, setCartOpen, wish, toggleWish, brand, setBrand, sheet, openSheet,
      toast, say: setToast,
    }),
    [lang, t, lines, add, setQty, cartOpen, wish, toggleWish, brand, setBrand, sheet, toast],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
