import type { Metadata } from "next";
import { WishlistPage } from "@/components/Commerce";
import { h, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/wishlist">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: h(lang, "Wishlist", "Wishlist") } : {};
}

export default function Page() {
  return <WishlistPage />;
}
