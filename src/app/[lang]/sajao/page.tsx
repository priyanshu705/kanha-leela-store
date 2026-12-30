import type { Metadata } from "next";
import { SajaoStudio } from "@/components/Commerce";
import { h, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/sajao">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: h(lang, "3D सजाओ studio", "3D Sajao studio") } : {};
}

export default function Page() {
  return <SajaoStudio />;
}
