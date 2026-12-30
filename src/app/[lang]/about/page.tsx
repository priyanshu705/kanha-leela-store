import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductArt } from "@/components/arts";
import { h, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: h(lang, "हमारी कहानी", "Our story") } : {};
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const values = [
    { k: "poshak" as const, c: ["#f2b705", "#c0392b"] as [string, string], t: h(lang, "कारीगरों के हाथ से", "Made by artisans"), d: h(lang, "Vrindavan और Mathura के कारीगर परिवार हर पोशाक सिलते हैं, उचित मेहनताने पर।", "Artisan families in Vrindavan and Mathura stitch every poshak, for fair pay.") },
    { k: "mukut" as const, c: ["#e0a526", "#0e7c86"] as [string, string], t: h(lang, "असली photo, सही साइज़", "Real photos, true sizes"), d: h(lang, "कोई filter नहीं। साइज़ इंच में नापे हुए, ताकि ठाकुर जी पर सही बैठे।", "No filters. Sizes measured in inches so they fit Thakur ji right.") },
    { k: "thali" as const, c: ["#d4a017", "#b23a48"] as [string, string], t: h(lang, "सेवा भाव से", "Served with devotion"), d: h(lang, "हर order WhatsApp पर confirm होता है, और हर parcel प्रेम से pack।", "Every order is confirmed on WhatsApp and every parcel packed with care.") },
  ];
  return (
    <div className="about">
      <section className="about-hero">
        <div className="wrap">
          <p className="eyebrow">{h(lang, "हमारी कहानी", "Our story")}</p>
          <h1>{h(lang, "ब्रज की गलियों से, आपके घर के मंदिर तक", "From the lanes of Braj to your home temple")}</h1>
          <p className="lede">{h(lang, "हम एक छोटी टीम हैं जो Vrindavan के Loi Bazaar के कारीगरों के साथ मिलकर Laddu Gopal जी का श्रृंगार बनाती है। हमारा सपना है कि हर भक्त को घर बैठे वही श्रृंगार मिले जो ब्रज के मंदिरों में सजता है।", "We are a small team working with the artisans of Vrindavan's Loi Bazaar to make shringar for Laddu Gopal ji. Our dream is that every devotee can get, at home, the same shringar that adorns the temples of Braj.")}</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap values">
          {values.map((v) => (
            <div key={v.t} className="value">
              <ProductArt kind={v.k} colors={v.c} className="v-art" />
              <h2>{v.t}</h2>
              <p>{v.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="band about-quote">
        <div className="wrap">
          <blockquote>{h(lang, "“पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति” — जो प्रेम से एक पत्ता भी अर्पित करे, ठाकुर जी उसे स्वीकार करते हैं।", "“Patram pushpam phalam toyam” — even a leaf offered with love is accepted by Thakur ji.")}</blockquote>
          <cite>Bhagavad Gita 9.26</cite>
          <Link className="btn" href={`/${lang}/shop`}>{h(lang, "श्रृंगार देखें", "Browse shringar")}</Link>
        </div>
      </section>
    </div>
  );
}
