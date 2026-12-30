"use client";
import type { Theme } from "@/lib/catalog";
import type { Dict, Locale } from "@/lib/i18n";
import { Checkout } from "./Checkout";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Cart, Catalogue, Footer, ProductSheet, Sajao, ShopTheLook, ThemeStrip, Trust } from "./Sections";
import { StoreProvider } from "./store";

export function Storefront({ lang, t, theme }: { lang: Locale; t: Dict; theme: Theme }) {
  return (
    <StoreProvider lang={lang} t={t}>
      <div className="site" data-theme={theme.slug}>
        <Header slug={theme.slug} />
        <main>
          <Hero theme={theme} />
          <Trust />
          <ShopTheLook theme={theme} />
          <ThemeStrip current={theme} />
          <Sajao />
          <Catalogue />
        </main>
        <Footer />
        <ProductSheet />
        <Cart />
        <Checkout />
      </div>
    </StoreProvider>
  );
}
