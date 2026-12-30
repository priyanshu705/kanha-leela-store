import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { ShopTheLook, ThemeStrip, Trust } from "@/components/Sections";
import { getTheme, themes } from "@/lib/catalog";
import { hasLocale, locales, tr } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.flatMap((lang) => themes.map((t) => ({ lang, slug: t.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/leela/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const theme = getTheme(slug);
  if (!theme || !hasLocale(lang)) return {};
  return { title: tr(theme.title, lang), description: tr(theme.line, lang) };
}

export default async function Leela({ params }: PageProps<"/[lang]/leela/[slug]">) {
  const { lang, slug } = await params;
  const theme = getTheme(slug);
  if (!hasLocale(lang) || !theme) notFound();
  return (
    <>
      <Hero theme={theme} />
      <Trust />
      <ShopTheLook theme={theme} />
      <ThemeStrip current={theme} />
    </>
  );
}
