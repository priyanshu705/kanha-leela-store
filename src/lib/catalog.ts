import type { Text } from "./i18n";

export type ArtKind = "poshak" | "mukut" | "bansuri" | "mala" | "matki" | "jhula" | "murti" | "thali" | "pichwai" | "tee" | "singhasan" | "bell" | "lota" | "diya";

export type CategoryId = "poshak" | "shringar" | "seva" | "murti" | "puja" | "apparel" | "decor";
export type Badge = "bestseller" | "new" | "festival" | "handmade";

export type Product = {
  id: string;
  name: Text;
  price: number;
  mrp?: number;
  kind: ArtKind;
  category: CategoryId;
  colors: [string, string]; // main, trim: drives the illustration and the 3D model
  sizes?: string[];
  badge?: Badge;
  desc: Text;
  details: Text[];
  collections?: string[];
  photo?: PhotoId;
};

/**
 * Freely licensed photos from Wikimedia Commons, used as representative images for the demo.
 * They are not photos of our own stock: replace them with the client's product photos before launch.
 * CC BY / CC BY-SA require the credit shown on the product page and on /policy/credits.
 */
export const photos = {
  "poshak-bandhej": { file: "Krishna ji.jpg", author: "Manisha sardwal", license: "CC BY-SA 4.0" },
  "poshak-gulabi": { file: "Laddu gopal ji.jpg", author: "Manisha sardwal", license: "CC BY-SA 4.0" },
  "poshak-holi": { file: "Laddu gopal.jpg", author: "Qshreya", license: "CC BY 3.0" },
  "mukut-kundan": { file: "Bal Gopal.jpg", author: "Iamharishjoshi", license: "CC BY-SA 4.0" },
  "mala-phool": { file: "Decorated idol of Lord Krishna.jpg", author: "The open draft", license: "CC BY-SA 4.0" },
  "shringar-darshan": { file: "Decorated idol of Lord Krishna (Laddu Gopal) in home shrine, India.jpg", author: "The open draft", license: "CC BY-SA 4.0" },
  "murti-silver-crawling": { file: "Silver-plated-blue-Laddu-Gopal-idol-baby-Krishna-crawling.jpg", author: "HanumanSevak2025", license: "CC BY-SA 4.0" },
  "murti-brass-laddu": { file: "Sculpture of infant Krishna, National Crafts Museum and Hast Kala Academy, new Delhi.jpg", author: "SpeakingArch", license: "CC BY-SA 4.0" },
  "murti-brass-dancing": { file: "Laddu Gopal Having Sweet Ball - Bronze - Modern Age - ACCN 48-3443 - Government Museum - Mathura 2013-02-24 6618.JPG", author: "Biswarup Ganguly", license: "CC BY 3.0" },
  "jhula-sawan": { file: "Laddu Gopal ji in a beautiful swing (Jhula).jpg", author: "PankajUt", license: "CC BY-SA 4.0" },
  "pichwai-gau": { file: "Pichwai by unknown Rajasthani artist.jpg", author: "Unknown Rajasthani artist", license: "Public domain" },
  "pichwai-kadamb": { file: "Temple hanging (pechhavai) - Google Art Project.jpg", author: "Unknown artist, Museum of Fine Arts Boston (Google Art Project)", license: "Public domain" },
  "pichwai-raas": { file: "Temple hanging in the Indian Museum, Kolkata.jpg", author: "Xopolino (photo)", license: "Public domain (PD-Art)" },
  "diya-brass": { file: "A lit Diyo.jpg", author: "BRPever", license: "CC BY-SA 4.0" },
} as const;
export type PhotoId = keyof typeof photos;
export const photoSrc = (id: PhotoId) => `/products/${id}.webp`;
export const photoPage = (id: PhotoId) => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(photos[id].file.replace(/ /g, "_"));

/** Kinds that have a procedural 3D model in the viewer. */
export const has3D = (k: ArtKind) => ["poshak", "mukut", "bansuri", "mala", "matki", "jhula", "murti", "thali", "diya"].includes(k);

export const categories: { id: CategoryId; name: Text; kind: ArtKind; colors: [string, string] }[] = [
  { id: "poshak", name: { hi: "Laddu Gopal पोशाक", en: "Laddu Gopal poshak" }, kind: "poshak", colors: ["#f2b705", "#c0392b"] },
  { id: "shringar", name: { hi: "मुकुट और श्रृंगार", en: "Mukut & shringar" }, kind: "mukut", colors: ["#e0a526", "#0e7c86"] },
  { id: "seva", name: { hi: "झूला, सिंहासन, बिस्तर", en: "Jhula, singhasan, bistar" }, kind: "singhasan", colors: ["#d4a017", "#c0392b"] },
  { id: "murti", name: { hi: "मूर्तियाँ", en: "Murtis" }, kind: "murti", colors: ["#c8963e", "#7a4b12"] },
  { id: "puja", name: { hi: "पूजा सामग्री", en: "Puja items" }, kind: "thali", colors: ["#d4a017", "#b23a48"] },
  { id: "decor", name: { hi: "Pichwai और decor", en: "Pichwai & decor" }, kind: "pichwai", colors: ["#1f5f4a", "#e9a0b4"] },
  { id: "apparel", name: { hi: "भक्तों के वस्त्र", en: "Devotee apparel" }, kind: "tee", colors: ["#f6efe4", "#1d3c78"] },
];

export const badges: Record<Badge, Text> = {
  bestseller: { hi: "सबसे ज़्यादा पसंद", en: "Bestseller" },
  new: { hi: "नया", en: "New" },
  festival: { hi: "उत्सव special", en: "Festival special" },
  handmade: { hi: "हस्तनिर्मित", en: "Handmade" },
};

export const collections: { id: string; name: Text; line: Text; colors: [string, string]; photo?: PhotoId }[] = [
  { id: "janmashtami", name: { hi: "Janmashtami 2027", en: "Janmashtami 2027" }, line: { hi: "25 अगस्त · नंदोत्सव की तैयारी", en: "25 August · get ready for Nandotsav" }, colors: ["#0b4f6c", "#f2b705"], photo: "shringar-darshan" },
  { id: "holi", name: { hi: "Barsana Holi", en: "Barsana Holi" }, line: { hi: "Phulera Dooj से Holi तक, 10–22 मार्च", en: "Phulera Dooj to Holi, 10–22 March" }, colors: ["#c2185b", "#ffd166"], photo: "poshak-holi" },
  { id: "daily", name: { hi: "रोज़ की सेवा", en: "Daily seva" }, line: { hi: "हल्की, नरम cotton पोशाक", en: "Light, soft cotton poshak" }, colors: ["#e86a92", "#fff4d6"], photo: "poshak-gulabi" },
  { id: "full-set", name: { hi: "पूरा श्रृंगार set", en: "Full shringar sets" }, line: { hi: "पोशाक + मुकुट + माला + बांसुरी", en: "Poshak + mukut + mala + bansuri" }, colors: ["#1f5f4a", "#e0a526"], photo: "mala-phool" },
];

const S = ["0", "1", "2", "3", "4", "5", "6"];
const T = (hi: string, en: string): Text => ({ hi, en });
const poshakDetails = [
  T("नरम cotton lining, ठाकुर जी को चुभे नहीं", "Soft cotton lining that never scratches"),
  T("Velcro closure, पहनाना आसान", "Easy velcro closure"),
  T("Vrindavan के कारीगरों का हाथ का काम", "Hand-finished by Vrindavan artisans"),
  T("ज़री को हल्के हाथ से धोएँ, छाँव में सुखाएँ", "Hand wash zari gently, dry in shade"),
];
const light = [T("हल्का, सिर पर टिका रहे", "Lightweight, stays in place"), T("पीछे से adjustable", "Adjustable at the back")];
const brass = [T("ठोस पीतल, हाथ से polish", "Solid brass, hand-polished"), T("टूटा मिले तो unboxing video पर नया", "Free replacement for transit damage with unboxing video")];
const art = [T("Museum-grade paper, सागौन frame", "Museum-grade paper, teak frame"), T("दीवार पर टाँगने का hook साथ में", "Wall hook included")];
const pod = [T("100% cotton, 180 GSM", "100% cotton, 180 GSM"), T("Print-on-demand, 3–5 दिन में dispatch", "Made to order, dispatch in 3–5 days")];

type P = Product;
const po = (id: string, hi: string, en: string, price: number, mrp: number | undefined, colors: [string, string], dhi: string, den: string, extra: Partial<P> = {}): P =>
  ({ id, name: T(hi, en), price, mrp, kind: "poshak", category: "poshak", colors, sizes: S, desc: T(dhi, den), details: poshakDetails, ...extra });

// Names, price points and size ranges follow what Laddu Gopal stores in India actually sell (see docs research notes).
// Descriptions are our own words.
export const products: Product[] = [
  // ---- Poshak ----
  po("poshak-peetambar", "पीताम्बर रेशम पोशाक", "Peetambar silk poshak", 449, 599, ["#f2b705", "#c0392b"], "Janmashtami की पहचान, चमकीले पीले रेशम पर लाल ज़री का किनारा। साथ में मैचिंग पगड़ी।", "The colour of Janmashtami: bright yellow silk with a red zari border and a matching pagdi.", { badge: "bestseller", collections: ["janmashtami", "full-set"] }),
  po("poshak-bandhej", "लाल बांधनी पोशाक", "Red bandhani poshak", 499, 649, ["#c0392b", "#f6d365"], "Rajasthan की बांधनी का लाल घेरदार जामा, गुलाबी फूल और सुनहरी किनारी।", "A flared red bandhani jama from Rajasthan with a pink flower and golden lace.", { badge: "bestseller", photo: "poshak-bandhej", collections: ["daily"] }),
  po("poshak-gulabi", "गुलाबी गोटा पोशाक", "Gulabi gota poshak", 549, undefined, ["#e86a92", "#f6d365"], "गुलाबी cotton-silk पर गोटा-पत्ती, राधा रानी के प्रिय रंग में।", "Pink cotton-silk with gota-patti, in Radha Rani's favourite colour.", { photo: "poshak-gulabi", collections: ["daily"] }),
  po("poshak-morpankhi", "मोरपंखी ज़री पोशाक", "Morpankhi zari poshak", 799, 999, ["#0e7c86", "#e0a526"], "मोरपंख के नीले-हरे रंग में भारी ज़री का काम, उत्सव और ख़ास दर्शन के लिए।", "Peacock teal with heavy zari work, for festivals and special darshan.", { badge: "handmade", collections: ["janmashtami", "full-set"] }),
  po("poshak-kesar", "केसरिया उत्सव पोशाक", "Kesariya festival poshak", 1199, 1499, ["#ef6c00", "#ffe082"], "केसरिया velvet, मोती और कुंदन जड़ाई। पगड़ी, पटका और कमरबंद साथ में।", "Saffron velvet with pearl and kundan work. Pagdi, patka and kamarbandh included.", { badge: "festival", collections: ["holi", "janmashtami"] }),
  po("poshak-holi", "होली फूलों वाली सफ़ेद पोशाक", "Holi white phool poshak", 599, 699, ["#fff4e6", "#e86a92"], "Barsana की होली के लिए सफ़ेद mulmul, जिस पर गुलाल के रंग खिलते हैं।", "White mulmul for Barsana Holi that lets the gulal colours bloom.", { badge: "festival", photo: "poshak-holi", collections: ["holi"] }),
  po("poshak-annakoot", "अन्नकूट ज़रदोज़ी पोशाक", "Annakoot zardozi poshak", 949, 1049, ["#7b1e3a", "#e0a526"], "Govardhan पूजा के लिए गहरे maroon पर ज़रदोज़ी की बेल।", "Deep maroon with a zardozi vine for Govardhan puja.", { badge: "festival", collections: ["janmashtami"] }),
  po("poshak-diwali", "Diwali लाल कमल पोशाक", "Diwali red lotus poshak", 699, 799, ["#b3261e", "#f6c453"], "लाल satin पर सुनहरे कमल, दीपावली की रात के लिए।", "Golden lotuses on red satin for Diwali night.", {}),
  po("poshak-velvet", "Royal velvet कुंदन पोशाक", "Royal velvet kundan poshak", 1799, 2199, ["#3b1f6e", "#e0a526"], "गहरे जामुनी velvet पर हाथ से जड़े कुंदन, ख़ास दर्शन और भेंट के लिए।", "Hand-set kundan on deep purple velvet, for special darshan and gifting.", { badge: "handmade", collections: ["full-set"] }),
  po("poshak-hara", "हरियाली सावन पोशाक", "Hariyali Sawan poshak", 399, undefined, ["#2e9e5b", "#f6d365"], "सावन के झूले के लिए हल्की हरी mulmul पोशाक।", "Light green mulmul poshak for the Sawan jhula.", { badge: "new", collections: ["daily"] }),
  po("poshak-neel", "नीलांबर रात्रि पोशाक", "Neelambar night poshak", 349, undefined, ["#1d3c78", "#e9c46a"], "शयन आरती के लिए गहरे नीले soft cotton की पोशाक।", "Deep blue soft cotton poshak for shayan aarti.", { collections: ["daily"] }),
  po("poshak-mulmul", "रोज़ की mulmul पोशाक", "Everyday mulmul poshak", 249, 299, ["#fde2a7", "#e86a92"], "गर्मियों के लिए हल्की, हवादार mulmul। रोज़ बदलने के लिए 3 रंग।", "Light, airy mulmul for summer. Comes in 3 colours for daily change.", { collections: ["daily"] }),
  po("poshak-woollen", "सर्दी की ऊनी पोशाक", "Winter woollen poshak", 449, undefined, ["#8e2a6b", "#ffffff"], "हाथ से बुनी ऊनी पोशाक, टोपी और मोज़े के साथ, ताकि ठाकुर जी को ठंड न लगे।", "Hand-knitted woollen poshak with cap and socks to keep Thakur ji warm.", { badge: "new" }),
  po("poshak-radha-naam", "राधा नाम श्रृंगार पोशाक", "Radha Naam shringar poshak", 399, undefined, ["#f4a3bd", "#c0392b"], "पूरी पोशाक पर 'राधा' नाम की छपाई, हल्के गुलाबी cotton पर।", "'Radha' printed all over soft pink cotton.", {}),

  // ---- Mukut & shringar ----
  { id: "mukut-morpankh", name: T("मोरपंख स्वर्ण मुकुट", "Peacock feather gold mukut"), price: 349, kind: "mukut", category: "shringar", colors: ["#e0a526", "#0e7c86"], sizes: S, badge: "bestseller", collections: ["full-set", "janmashtami"], desc: T("सुनहरे मुकुट पर असली जैसा मोरपंख, कुंदन के नग।", "Golden mukut with a lifelike peacock feather and kundan stones."), details: light },
  { id: "mukut-kundan", name: T("कुंदन stone मुकुट", "Kundan stone mukut"), price: 649, mrp: 799, kind: "mukut", category: "shringar", colors: ["#c9d3d8", "#1b7f5c"], sizes: S, badge: "handmade", photo: "mukut-kundan", collections: ["full-set"], desc: T("चाँदी जैसी चमक वाला मुकुट, हरे और सफ़ेद stone, बीच में मोरपंख।", "A silver-toned mukut with green and white stones and a peacock feather at the centre."), details: light },
  { id: "mukut-moti", name: T("मोती जड़ित मुकुट", "Pearl studded mukut"), price: 499, kind: "mukut", category: "shringar", colors: ["#f5f0e6", "#c0392b"], sizes: S, collections: ["full-set"], desc: T("सफ़ेद मोती और लाल नग, शरद पूर्णिमा और रास के लिए।", "White pearls with red stones, for Sharad Purnima and raas."), details: light },
  { id: "mukut-combo", name: T("मोर मुकुट Janmashtami combo", "Mor mukut Janmashtami combo"), price: 449, mrp: 509, kind: "mukut", category: "shringar", colors: ["#e0a526", "#c0392b"], sizes: S, badge: "festival", collections: ["janmashtami"], desc: T("मुकुट, कुंडल और बाजूबंद का set।", "Mukut, kundal and bajuband set."), details: light },
  { id: "kalangi", name: T("मोती कलंगी", "Pearl kalangi"), price: 129, kind: "mukut", category: "shringar", colors: ["#f5f0e6", "#e86a92"], desc: T("पगड़ी पर लगाने वाली मोतियों की कलंगी।", "A pearl kalangi for the pagdi."), details: light },
  { id: "mala-vaijayanti", name: T("वैजयंती माला", "Vaijayanti mala"), price: 199, kind: "mala", category: "shringar", colors: ["#c0392b", "#f6d365"], collections: ["full-set"], desc: T("लाल और सुनहरे मनकों की वैजयंती माला।", "A vaijayanti mala of red and golden beads."), details: [T("दो लंबाई में", "Comes in two lengths")] },
  { id: "mala-phool", name: T("Artificial फूलों की माला", "Artificial flower garland"), price: 159, kind: "mala", category: "shringar", colors: ["#f2b705", "#ffffff"], photo: "mala-phool", collections: ["full-set"], desc: T("गेंदे और मोगरे जैसे फूल जो मुरझाते नहीं, रोज़ के श्रृंगार के लिए।", "Marigold and mogra style flowers that never wilt, for daily shringar."), details: [T("धोकर दोबारा इस्तेमाल करें", "Washable and reusable")] },
  { id: "haar-ad", name: T("American diamond हार", "American diamond haar"), price: 179, kind: "mala", category: "shringar", colors: ["#e8eef2", "#1b7f5c"], badge: "new", desc: T("चमकते AD stones का छोटा हार।", "A small haar of sparkling AD stones."), details: [T("Anti-tarnish polish", "Anti-tarnish polish")] },
  { id: "payal", name: T("घुंघरू पायल जोड़ी", "Ghungroo payal pair"), price: 309, kind: "mala", category: "shringar", colors: ["#d4a017", "#d4a017"], desc: T("छोटे घुंघरू वाली पायल, ठाकुर जी के चरणों के लिए।", "Tiny ghungroo anklets for Thakur ji's feet."), details: [T("साइज़ 0–6 में फिट", "Fits sizes 0–6")] },
  { id: "bansuri-chandan", name: T("चंदन बांसुरी", "Sandalwood bansuri"), price: 149, kind: "bansuri", category: "shringar", colors: ["#b07d3c", "#e0a526"], badge: "bestseller", collections: ["full-set"], desc: T("चंदन की ख़ुशबू वाली छोटी बांसुरी, लाल फुंदने के साथ।", "A small sandalwood-scented bansuri with a red tassel."), details: [T("साइज़ 0–6 सबके हाथ में आती है", "Fits sizes 0–6")] },
  { id: "bansuri-moti", name: T("मोती बांसुरी", "Pearl bansuri"), price: 229, kind: "bansuri", category: "shringar", colors: ["#f3e3c3", "#c0392b"], desc: T("मोतियों से सजी सफ़ेद बांसुरी।", "A white bansuri adorned with pearls."), details: [T("साइज़ 0–6 सबके हाथ में आती है", "Fits sizes 0–6")] },
  { id: "mala-bansi-combo", name: T("माला-बंसी combo", "Mala-bansi combo"), price: 289, mrp: 348, kind: "bansuri", category: "shringar", colors: ["#b07d3c", "#c0392b"], desc: T("वैजयंती माला और चंदन बांसुरी साथ में।", "Vaijayanti mala and sandalwood bansuri together."), details: [T("Set पर बचत", "Save as a set")] },

  // ---- Jhula, singhasan, bistar ----
  { id: "jhula-sawan", name: T("सावन फूल झूला", "Sawan flower jhula"), price: 1499, mrp: 1899, kind: "jhula", category: "seva", colors: ["#e0a526", "#e86a92"], sizes: ["1–3", "4–6"], badge: "festival", photo: "jhula-sawan", desc: T("मोर वाली नक्काशी का धातु का झूला, फूलों की बेल के साथ। Jhulan यात्रा 12–17 अगस्त।", "A metal jhula with peacock carving and a flower vine. Jhulan Yatra is 12–17 August."), details: [T("आसानी से जुड़ता है", "Easy to assemble")] },
  { id: "jhula-meenakari", name: T("मीनाकारी झूला", "Meenakari jhula"), price: 1199, kind: "jhula", category: "seva", colors: ["#1b7f5c", "#e86a92"], sizes: ["1–3", "4–6"], desc: T("हरे-गुलाबी मीनाकारी वाला हल्का झूला।", "A light jhula with green and pink meenakari."), details: [T("आसानी से जुड़ता है", "Easy to assemble")] },
  { id: "singhasan-wood", name: T("नक्काशीदार लकड़ी का सिंहासन", "Carved wooden singhasan"), price: 999, mrp: 1399, kind: "singhasan", category: "seva", colors: ["#8a5a1a", "#e0a526"], sizes: ["0–2", "3–4", "5–6"], badge: "handmade", desc: T("Saharanpur की शीशम लकड़ी पर हाथ की नक्काशी।", "Hand carving on Saharanpur sheesham wood."), details: [T("ठोस शीशम", "Solid sheesham")] },
  { id: "bistar-velvet", name: T("Velvet बिस्तर और रज़ाई", "Velvet bistar with razai"), price: 399, mrp: 499, kind: "singhasan", category: "seva", colors: ["#b3261e", "#f6c453"], sizes: ["0–2", "3–4", "5–6"], desc: T("शयन के लिए नरम गद्दा, तकिया और रज़ाई।", "A soft mattress, pillow and razai for shayan."), details: [T("धोने लायक cover", "Washable cover")] },
  { id: "aasan", name: T("गोटा पत्ती आसन", "Gota patti aasan"), price: 199, kind: "singhasan", category: "seva", colors: ["#e86a92", "#f6d365"], desc: T("पूजा की चौकी के लिए छोटा गद्दीदार आसन।", "A small cushioned aasan for the puja chowki."), details: [T("दोनों तरफ़ इस्तेमाल करें", "Reversible")] },

  // ---- Murtis ----
  { id: "murti-brass-laddu", name: T("पीतल Laddu Gopal मूर्ति", "Brass Laddu Gopal murti"), price: 1299, kind: "murti", category: "murti", colors: ["#c8963e", "#7a4b12"], sizes: ["2", "3", "4"], badge: "bestseller", photo: "murti-brass-laddu", desc: T("घुटनों के बल, हाथ में लड्डू लिए Laddu Gopal, ठोस पीतल में ढली।", "Laddu Gopal crawling with a laddu in hand, cast in solid brass."), details: brass },
  { id: "murti-silver-crawling", name: T("Silver-plated नीले Laddu Gopal", "Silver-plated blue Laddu Gopal"), price: 899, mrp: 1099, kind: "murti", category: "murti", colors: ["#6fa8dc", "#d9d9d9"], sizes: ["3", "4", "5"], badge: "new", photo: "murti-silver-crawling", desc: T("नीले रंग के बाल गोपाल, चाँदी की परत वाले गहने और मोरपंख मुकुट।", "Blue Bal Gopal with silver-plated ornaments and a peacock crown."), details: [T("हाथ से रंगा", "Hand-painted"), ...brass.slice(1)] },
  { id: "murti-brass-dancing", name: T("नृत्य करते बाल कृष्ण (पीतल)", "Dancing Bal Krishna (brass)"), price: 1899, kind: "murti", category: "murti", colors: ["#a07a3c", "#5a3d12"], badge: "handmade", photo: "murti-brass-dancing", desc: T("एक पैर पर नाचते, हाथ में माखन लिए बाल कृष्ण। पुरानी पीतल की finish।", "Bal Krishna dancing on one foot with makhan in hand, antique brass finish."), details: brass },
  { id: "murti-black-brass", name: T("काले पीतल की Laddu Gopal", "Black brass Laddu Gopal"), price: 999, kind: "murti", category: "murti", colors: ["#3a3a3a", "#c8963e"], sizes: ["2", "3"], desc: T("9.5 cm, 300 ग्राम की काले पीतल की मूर्ति।", "A 9.5 cm, 300 g black brass murti."), details: brass },
  { id: "murti-radha-krishna", name: T("राधा-कृष्ण युगल मूर्ति", "Radha-Krishna yugal murti"), price: 2499, mrp: 2999, kind: "murti", category: "murti", colors: ["#d4a76a", "#8a5a1a"], badge: "new", desc: T("पीतल की युगल मूर्ति, घर के मंदिर के लिए 6 इंच।", "A 6-inch brass yugal murti for the home temple."), details: brass },
  { id: "murti-marble", name: T("मकराना marble राधा-कृष्ण, 12 इंच", "Makrana marble Radha-Krishna, 12 in"), price: 16500, kind: "murti", category: "murti", colors: ["#f4f1e8", "#c0392b"], badge: "handmade", desc: T("Jaipur के कारीगरों की हाथ से रंगी marble की युगल जोड़ी। ऑर्डर पर 3 हफ़्ते में।", "A hand-painted marble pair by Jaipur artisans. Made to order in 3 weeks."), details: [T("असली Makrana marble", "Genuine Makrana marble"), T("बीमा के साथ delivery", "Insured delivery")] },

  // ---- Puja ----
  { id: "thali-puja", name: T("पीतल पूजा थाली set", "Brass puja thali set"), price: 649, kind: "thali", category: "puja", colors: ["#d4a017", "#b23a48"], desc: T("थाली, दीया, कटोरी और घंटी का पूरा set।", "Thali, diya, bowls and bell in one set."), details: brass.slice(0, 1) },
  { id: "thali-7in", name: T("पीतल थाली 7 इंच", "Brass thali 7 in"), price: 245, kind: "thali", category: "puja", colors: ["#d4a017", "#d4a017"], desc: T("भोग और आरती के लिए सादी पीतल की थाली।", "A plain brass thali for bhog and aarti."), details: brass.slice(0, 1) },
  { id: "diya-brass", name: T("पीतल का दीया", "Brass diya"), price: 175, kind: "diya", category: "puja", colors: ["#d4a017", "#ffb703"], badge: "bestseller", photo: "diya-brass", desc: T("घी के दीये के लिए भारी पीतल का दीया।", "A heavy brass diya for ghee lamps."), details: brass.slice(0, 1) },
  { id: "diya-pair", name: T("पीतल दीया जोड़ी", "Brass diya pair"), price: 295, kind: "diya", category: "puja", colors: ["#c8963e", "#ffb703"], desc: T("मंदिर के दोनों ओर रखने के लिए दो दीये।", "Two diyas for either side of the mandir."), details: brass.slice(0, 1) },
  { id: "lota", name: T("पीतल का लोटा", "Brass lota"), price: 265, kind: "lota", category: "puja", colors: ["#d4a017", "#9a6b12"], desc: T("अभिषेक और जल अर्पण के लिए।", "For abhishek and offering water."), details: brass.slice(0, 1) },
  { id: "bell-garuda", name: T("गरुड़ घंटी", "Garuda bell"), price: 395, kind: "bell", category: "puja", colors: ["#c8963e", "#7a4b12"], desc: T("गरुड़ जी वाली पीतल की घंटी, साफ़ और मधुर आवाज़।", "A brass bell with Garuda ji on top, clear sweet tone."), details: brass.slice(0, 1) },
  { id: "mala-tulsi", name: T("तुलसी कंठी माला", "Tulsi kanthi mala"), price: 129, kind: "mala", category: "puja", colors: ["#8a6a3a", "#c8963e"], badge: "handmade", desc: T("Vrindavan की तुलसी से बनी 108 मनकों की माला।", "A 108-bead mala made from Vrindavan tulsi."), details: [T("हाथ से पिरोई", "Hand-strung")] },
  { id: "matki-makhan", name: T("माखन मटकी (मिट्टी)", "Clay makhan matki"), price: 249, kind: "matki", category: "puja", colors: ["#b5562a", "#f6efe4"], collections: ["janmashtami"], desc: T("मटकी फोड़ और भोग के लिए रंगी हुई मिट्टी की मटकी।", "Painted clay matki for bhog and matki-phod."), details: [T("Food-safe अंदरूनी परत", "Food-safe inner coat")] },

  // ---- Pichwai & decor ----
  { id: "pichwai-gau", name: T("गौ चारण Pichwai print", "Gau Charan Pichwai print"), price: 1899, mrp: 2299, kind: "pichwai", category: "decor", colors: ["#1f5f4a", "#e9a0b4"], badge: "handmade", photo: "pichwai-gau", desc: T("पारंपरिक Pichwai की museum-quality छपाई: श्रीनाथजी, गायें और कमल।", "A museum-quality print of a traditional Pichwai: Shrinathji, cows and lotuses."), details: art },
  { id: "pichwai-kadamb", name: T("कदंब वृक्ष Pichwai print", "Kadamba tree Pichwai print"), price: 3499, mrp: 3999, kind: "pichwai", category: "decor", colors: ["#9b1b1b", "#e0a526"], badge: "new", photo: "pichwai-kadamb", desc: T("लाल ज़मीन पर सुनहरे कदंब के पेड़ और गोपियाँ, 19वीं सदी के मंदिर के पर्दे की छपाई।", "Golden kadamba trees and gopis on red, printed from a 19th-century temple hanging."), details: art },
  { id: "pichwai-raas", name: T("दान लीला Pichwai print", "Daan Leela Pichwai print"), price: 2199, kind: "pichwai", category: "decor", colors: ["#14245a", "#f4f1e8"], photo: "pichwai-raas", desc: T("Nathdwara शैली में दान लीला, framed print।", "Daan Leela in the Nathdwara style, framed print."), details: art },
  { id: "pichwai-kamdhenu", name: T("कामधेनु Vastu art", "Kamdhenu Vastu art"), price: 1800, kind: "pichwai", category: "decor", colors: ["#f4e1c1", "#c0392b"], desc: T("घर के उत्तर-पूर्व कोने के लिए कामधेनु गाय का canvas।", "A Kamdhenu canvas for the north-east corner of the home."), details: art },

  // ---- Apparel ----
  { id: "tee-radhe", name: T("राधे राधे cotton tee", "Radhe Radhe cotton tee"), price: 799, kind: "tee", category: "apparel", colors: ["#f6efe4", "#1d3c78"], sizes: ["S", "M", "L", "XL"], badge: "new", desc: T("सामने Devanagari में राधे राधे।", "Radhe Radhe in Devanagari on the front."), details: pod },
  { id: "tee-bansuri", name: T("बांसुरी printed tee", "Bansuri print tee"), price: 849, kind: "tee", category: "apparel", colors: ["#1d3c78", "#e0a526"], sizes: ["S", "M", "L", "XL"], desc: T("गहरे नीले पर सुनहरी बांसुरी।", "A golden bansuri on deep blue."), details: pod },
  { id: "tee-oversized", name: T("Oversized Krishna tee", "Oversized Krishna tee"), price: 999, kind: "tee", category: "apparel", colors: ["#6b4a2b", "#f6d365"], sizes: ["S", "M", "L", "XL"], desc: T("Brown oversized tee, पीठ पर कदंब और बांसुरी।", "A brown oversized tee with kadamba and bansuri on the back."), details: pod },
  { id: "dupatta-radhe", name: T("राधे नाम दुपट्टा", "Radhe naam dupatta"), price: 449, kind: "tee", category: "apparel", colors: ["#f4a3bd", "#c0392b"], desc: T("कीर्तन और परिक्रमा के लिए राधे नाम छपा cotton दुपट्टा।", "A cotton dupatta printed with Radhe for kirtan and parikrama."), details: [T("2.2 मीटर, soft cotton", "2.2 m, soft cotton")] },
];

export const byId = (id: string) => products.find((p) => p.id === id)!;
export const findProduct = (id: string) => products.find((p) => p.id === id);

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
