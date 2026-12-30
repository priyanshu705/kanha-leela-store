import { notFound } from "next/navigation";
import { HomePage } from "@/components/Home";
import { hasLocale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <HomePage />;
}
