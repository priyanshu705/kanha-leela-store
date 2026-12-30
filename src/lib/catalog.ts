import type { Text } from "./i18n";

export type ArtKind = "poshak" | "mukut" | "bansuri" | "mala" | "matki" | "jhula" | "murti" | "thali" | "pichwai" | "tee";

export type Product = {
  id: string;
  name: Text;
  price: number;
  mrp?: number;
  kind: ArtKind;
  category: CategoryId;
  colors: [string, string]; // main, trim — drives the product illustration
  sizes?: string[];
};

export type CategoryId = "poshak" | "shringar" | "murti" | "puja" | "apparel" | "decor";

export const categories: { id: CategoryId; name: Text; kind: ArtKind; colors: [string, string] }[] = [
  { id: "poshak", name: { hi: "Laddu Gopal पोशाक", en: "Laddu Gopal poshak" }, kind: "poshak", colors: ["#f2b705", "#c0392b"] },
  { id: "shringar", name: { hi: "मुकुट और श्रृंगार", en: "Mukut & shringar" }, kind: "mukut", colors: ["#e0a526", "#0e7c86"] },
  { id: "murti", name: { hi: "मूर्तियाँ", en: "Murtis" }, kind: "murti", colors: ["#c8963e", "#7a4b12"] },
  { id: "puja", name: { hi: "पूजा सामग्री", en: "Puja items" }, kind: "thali", colors: ["#d4a017", "#b23a48"] },
  { id: "apparel", name: { hi: "भक्तों के वस्त्र", en: "Devotee apparel" }, kind: "tee", colors: ["#f6efe4", "#1d3c78"] },
  { id: "decor", name: { hi: "Pichwai और decor", en: "Pichwai & decor" }, kind: "pichwai", colors: ["#1f5f4a", "#e9a0b4"] },
];

const S = ["0", "1", "2", "3", "4", "5", "6"];

export const products: Product[] = [
  { id: "poshak-peetambar", name: { hi: "पीताम्बर रेशम पोशाक", en: "Peetambar silk poshak" }, price: 449, mrp: 599, kind: "poshak", category: "poshak", colors: ["#f2b705", "#c0392b"], sizes: S },
  { id: "poshak-morpankhi", name: { hi: "मोरपंखी ज़री पोशाक", en: "Morpankhi zari poshak" }, price: 799, mrp: 999, kind: "poshak", category: "poshak", colors: ["#0e7c86", "#e0a526"], sizes: S },
  { id: "poshak-gulabi", name: { hi: "गुलाबी गोटा पोशाक", en: "Gulabi gota poshak" }, price: 549, kind: "poshak", category: "poshak", colors: ["#e86a92", "#f6d365"], sizes: S },
  { id: "poshak-kesar", name: { hi: "केसरिया उत्सव पोशाक", en: "Kesariya festival poshak" }, price: 1199, mrp: 1499, kind: "poshak", category: "poshak", colors: ["#ef6c00", "#ffe082"], sizes: S },
  { id: "mukut-morpankh", name: { hi: "मोरपंख स्वर्ण मुकुट", en: "Peacock feather gold mukut" }, price: 349, kind: "mukut", category: "shringar", colors: ["#e0a526", "#0e7c86"], sizes: S },
  { id: "mukut-moti", name: { hi: "मोती जड़ित मुकुट", en: "Pearl studded mukut" }, price: 499, kind: "mukut", category: "shringar", colors: ["#f5f0e6", "#c0392b"], sizes: S },
  { id: "bansuri-chandan", name: { hi: "चंदन बांसुरी", en: "Sandalwood bansuri" }, price: 149, kind: "bansuri", category: "shringar", colors: ["#b07d3c", "#e0a526"] },
  { id: "mala-vaijayanti", name: { hi: "वैजयंती माला", en: "Vaijayanti mala" }, price: 199, kind: "mala", category: "shringar", colors: ["#c0392b", "#f6d365"] },
  { id: "matki-makhan", name: { hi: "माखन मटकी (मिट्टी)", en: "Clay makhan matki" }, price: 249, kind: "matki", category: "puja", colors: ["#b5562a", "#f6efe4"] },
  { id: "jhula-sawan", name: { hi: "सावन फूल झूला", en: "Sawan flower jhula" }, price: 1499, mrp: 1899, kind: "jhula", category: "shringar", colors: ["#e0a526", "#e86a92"], sizes: ["1–3", "4–6"] },
  { id: "murti-brass-laddu", name: { hi: "पीतल Laddu Gopal मूर्ति", en: "Brass Laddu Gopal murti" }, price: 1299, kind: "murti", category: "murti", colors: ["#c8963e", "#7a4b12"], sizes: ["2", "3", "4"] },
  { id: "thali-puja", name: { hi: "पीतल पूजा थाली set", en: "Brass puja thali set" }, price: 649, kind: "thali", category: "puja", colors: ["#d4a017", "#b23a48"] },
  { id: "pichwai-gau", name: { hi: "गौ चारण Pichwai print", en: "Gau Charan Pichwai print" }, price: 1899, mrp: 2299, kind: "pichwai", category: "decor", colors: ["#1f5f4a", "#e9a0b4"] },
  { id: "tee-radhe", name: { hi: "राधे राधे cotton tee", en: "Radhe Radhe cotton tee" }, price: 799, kind: "tee", category: "apparel", colors: ["#f6efe4", "#1d3c78"], sizes: ["S", "M", "L", "XL"] },
];

export const byId = (id: string) => products.find((p) => p.id === id)!;

export type ThemeSlug = "makhan-chori" | "gau-charan" | "raas" | "utsav";

export type Hotspot = { productId: string; x: number; y: number; label: Text };

export type Theme = {
  slug: ThemeSlug;
  title: Text;
  line: Text;
  look: { poshak: string; mukut: string; extra: string };
  hotspots: Hotspot[];
};

// Hotspot x/y are % of the Kanha figure box (see KanhaFigure viewBox 0 0 300 340).
const spots = (poshak: string, mukut: string, extra: string, extraLabel: Text): Hotspot[] => [
  { productId: mukut, x: 50, y: 20, label: { hi: "मुकुट", en: "Mukut" } },
  { productId: poshak, x: 50, y: 66, label: { hi: "पोशाक", en: "Poshak" } },
  { productId: "bansuri-chandan", x: 80, y: 57, label: { hi: "बांसुरी", en: "Bansuri" } },
  { productId: "mala-vaijayanti", x: 40, y: 51, label: { hi: "माला", en: "Mala" } },
  { productId: extra, x: 14, y: 82, label: extraLabel },
];

export const themes: Theme[] = [
  {
    slug: "makhan-chori",
    title: { hi: "माखन चोरी", en: "Makhan Chori" },
    line: { hi: "भोर की धूप, झूलती मटकी और नटखट कान्हा", en: "Morning sun, a swinging matki and our mischievous Kanha" },
    look: { poshak: "poshak-peetambar", mukut: "mukut-morpankh", extra: "matki-makhan" },
    hotspots: spots("poshak-peetambar", "mukut-morpankh", "matki-makhan", { hi: "माखन मटकी", en: "Makhan matki" }),
  },
  {
    slug: "gau-charan",
    title: { hi: "गौ चारण", en: "Gau Charan" },
    line: { hi: "कदंब तले बांसुरी, गोकुल की गायें और कमल ताल", en: "Flute under the kadamba, Gokul's cows and the lotus pond" },
    look: { poshak: "poshak-morpankhi", mukut: "mukut-morpankh", extra: "pichwai-gau" },
    hotspots: spots("poshak-morpankhi", "mukut-morpankh", "pichwai-gau", { hi: "Pichwai print", en: "Pichwai print" }),
  },
  {
    slug: "raas",
    title: { hi: "बांसुरी और रास", en: "Bansuri & Raas" },
    line: { hi: "शरद पूर्णिमा की चाँदनी, यमुना पर तैरते दीप", en: "Sharad Purnima moonlight, diyas floating on the Yamuna" },
    look: { poshak: "poshak-gulabi", mukut: "mukut-moti", extra: "murti-brass-laddu" },
    hotspots: spots("poshak-gulabi", "mukut-moti", "murti-brass-laddu", { hi: "पीतल मूर्ति", en: "Brass murti" }),
  },
  {
    slug: "utsav",
    title: { hi: "उत्सव", en: "Utsav" },
    line: { hi: "सावन का झूला, Barsana का गुलाल, Janmashtami की रात", en: "Sawan jhula, Barsana gulal, the night of Janmashtami" },
    look: { poshak: "poshak-kesar", mukut: "mukut-moti", extra: "jhula-sawan" },
    hotspots: spots("poshak-kesar", "mukut-moti", "jhula-sawan", { hi: "सावन झूला", en: "Sawan jhula" }),
  },
];

export const getTheme = (slug: string) => themes.find((t) => t.slug === slug);

export const lookProducts = (t: Theme) => {
  const ids = [t.look.poshak, t.look.mukut, "bansuri-chandan", "mala-vaijayanti", t.look.extra];
  return ids.map(byId);
};
