import type { Metadata, Viewport } from "next";
import { Mukta, Tiro_Devanagari_Hindi } from "next/font/google";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { getDict, hasLocale, locales } from "@/lib/i18n";
import "../globals.css";

const body = Mukta({ weight: ["400", "500", "700"], subsets: ["devanagari", "latin"], variable: "--font-body" });
const head = Tiro_Devanagari_Hindi({ weight: "400", style: ["normal", "italic"], subsets: ["devanagari", "latin"], variable: "--font-head" });

export const metadata: Metadata = {
  title: { default: "यशोदा आँगन · Laddu Gopal पोशाक, श्रृंगार और मूर्तियाँ", template: "%s · यशोदा आँगन" },
  description: "Vrindavan के कारीगरों की Laddu Gopal पोशाक, मुकुट, श्रृंगार, मूर्तियाँ और Pichwai, लीला के हिसाब से सजी। Cash on Delivery.",
};
export const viewport: Viewport = { themeColor: "#0b4f6c", width: "device-width", initialScale: 1 };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${body.variable} ${head.variable}`}>
      <body>
        <Shell lang={lang} t={getDict(lang)}>{children}</Shell>
      </body>
    </html>
  );
}
