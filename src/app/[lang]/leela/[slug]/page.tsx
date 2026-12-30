import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Storefront } from "@/components/Storefront";
import { getTheme, themes } from "@/lib/catalog";
import { getDict, hasLocale, locales, tr } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.flatMap((lang) => themes.map((t) => ({ lang, slug: t.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/leela/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const theme = getTheme(slug);
  if (!theme || !hasLocale(lang)) return {};
  return { title: `${tr(theme.title, lang)} · ${lang === "hi" ? "यशोदा आँगन" : "Yashoda Angan"}`, description: tr(theme.line, lang) };
}

export default async function Leela({ params }: PageProps<"/[lang]/leela/[slug]">) {
  const { lang, slug } = await params;
  const theme = getTheme(slug);
  if (!hasLocale(lang) || !theme) notFound();
  return <Storefront lang={lang} t={getDict(lang)} theme={theme} />;
}
