import type { Metadata } from "next";
import { CartPage } from "@/components/Commerce";
import { h, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/cart">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: h(lang, "Cart", "Cart") } : {};
}

export default function Page() {
  return <CartPage />;
}
