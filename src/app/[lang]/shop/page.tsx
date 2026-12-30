import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopFallback, ShopPage } from "@/components/Shop";
import { h, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/shop">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: h(lang, "सारा श्रृंगार", "Shop all shringar"), description: h(lang, "Laddu Gopal पोशाक, मुकुट, बांसुरी, मूर्तियाँ और Pichwai, साइज़ 0–6।", "Laddu Gopal poshak, mukut, bansuri, murtis and Pichwai, sizes 0–6.") };
}

export default function Shop() {
  return (
    <Suspense fallback={<ShopFallback />}>
      <ShopPage />
    </Suspense>
  );
}
