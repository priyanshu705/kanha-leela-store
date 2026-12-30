import { notFound } from "next/navigation";
import { Storefront } from "@/components/Storefront";
import { getTheme } from "@/lib/catalog";
import { getDict, hasLocale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <Storefront lang={lang} t={getDict(lang)} theme={getTheme("makhan-chori")!} />;
}
