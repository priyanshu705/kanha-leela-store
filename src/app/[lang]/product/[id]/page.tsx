import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/ProductPage";
import { findProduct, products } from "@/lib/catalog";
import { hasLocale, locales, tr } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.flatMap((lang) => products.map((p) => ({ lang, id: p.id })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/product/[id]">): Promise<Metadata> {
  const { lang, id } = await params;
  const p = findProduct(id);
  if (!p || !hasLocale(lang)) return {};
  return { title: tr(p.name, lang), description: tr(p.desc, lang) };
}

export default async function Product({ params }: PageProps<"/[lang]/product/[id]">) {
  const { lang, id } = await params;
  const p = findProduct(id);
  if (!hasLocale(lang) || !p) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: tr(p.name, lang),
    description: tr(p.desc, lang),
    sku: p.id,
    offers: { "@type": "Offer", priceCurrency: "INR", price: p.price, availability: "https://schema.org/InStock" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ProductDetail p={p} />
    </>
  );
}
