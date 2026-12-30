import type { Metadata } from "next";
import { CheckoutPage } from "@/components/Commerce";
import { h, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/checkout">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: h(lang, "Checkout", "Checkout") } : {};
}

export default function Page() {
  return <CheckoutPage />;
}
