export const locales = ["hi", "en"] as const;
export type Locale = (typeof locales)[number];
export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

export type Text = { hi: string; en: string };
export const tr = (t: Text, l: Locale) => t[l];

const dict = {
  hi: {
    tagline: "ठाकुर जी का श्रृंगार, ब्रज की गलियों से",
    shopLook: "इस लीला का श्रृंगार",
    shopLookSub: "Scene में जो कान्हा जी पहने हैं, वही सब यहाँ है। चमकते बिंदुओं पर tap करें।",
    themes: "लीला चुनें",
    themesSub: "हर लीला का अपना रंग, अपना श्रृंगार",
    categories: "श्रेणियाँ",
    addToCart: "Cart में डालें",
    added: "जुड़ गया",
    size: "साइज़",
    sizeHint: "Laddu Gopal का साइज़ आधार से सिर तक (मुकुट छोड़कर)",
    cart: "Cart",
    emptyCart: "आपका cart खाली है",
    subtotal: "कुल",
    codFee: "COD शुल्क",
    total: "देय राशि",
    checkout: "Cash on Delivery से order करें",
    music: "बांसुरी",
    close: "बंद करें",
    sajao: "अपने Laddu Gopal को सजाओ",
    sajaoSub: "पोशाक, मुकुट और माला चुनें, पूरा set एक साथ cart में डालें। Set पर 10% की छूट।",
    poshak: "पोशाक",
    mukut: "मुकुट",
    mala: "माला",
    bansuri: "बांसुरी",
    addSet: "पूरा set cart में डालें",
    setPrice: "Set का दाम",
    name: "पूरा नाम",
    phone: "Mobile नंबर",
    pincode: "Pincode",
    address: "पूरा पता",
    city: "शहर",
    state: "राज्य",
    consent: "मैं order और delivery के लिए अपनी जानकारी इस्तेमाल करने की सहमति देता/देती हूँ।",
    placeOrder: "Order पक्का करें",
    orderDone: "राधे राधे! आपका order मिल गया",
    orderDoneSub: "Dispatch से पहले हम WhatsApp पर order confirm करेंगे। Order नंबर:",
    pinBad: "इस pincode पर अभी delivery नहीं है",
    pinOk: "Delivery उपलब्ध · 4–7 दिन",
    phoneBad: "10 अंकों का सही mobile नंबर लिखें",
    required: "यह ज़रूरी है",
    trust1: "Vrindavan के कारीगरों का हाथ का काम",
    trust2: "असली photo, बिना edit",
    trust3: "Cash on Delivery",
    trust4: "साइज़ ग़लत? आसान बदली",
    sample: "Sample products और illustrations: असली photos और videos आने पर बदल दिए जाएँगे।",
    explore: "श्रृंगार देखें",
    tryOn: "सजाकर देखें",
    brandPreview: "नाम preview",
    footerNote: "सभी scenes कलात्मक चित्रण हैं।",
    policies: ["Shipping नीति", "Return और बदली", "Privacy", "शिकायत अधिकारी", "हमसे संपर्क"],
    reduceMotion: "Animation रोकें",
    playMotion: "Animation चलाएँ",
  },
  en: {
    tagline: "Shringar for Thakur ji, from the lanes of Braj",
    shopLook: "Shop this leela's shringar",
    shopLookSub: "Everything Kanha ji wears in the scene is right here. Tap the glowing dots.",
    themes: "Choose a leela",
    themesSub: "Every leela has its own colours and its own shringar",
    categories: "Categories",
    addToCart: "Add to cart",
    added: "Added",
    size: "Size",
    sizeHint: "Laddu Gopal size is measured base to head (crown excluded)",
    cart: "Cart",
    emptyCart: "Your cart is empty",
    subtotal: "Subtotal",
    codFee: "COD fee",
    total: "Amount payable",
    checkout: "Order with Cash on Delivery",
    music: "Bansuri",
    close: "Close",
    sajao: "Dress your Laddu Gopal",
    sajaoSub: "Pick a poshak, mukut and mala, then add the whole set to your cart. 10% off on sets.",
    poshak: "Poshak",
    mukut: "Mukut",
    mala: "Mala",
    bansuri: "Bansuri",
    addSet: "Add full set to cart",
    setPrice: "Set price",
    name: "Full name",
    phone: "Mobile number",
    pincode: "Pincode",
    address: "Full address",
    city: "City",
    state: "State",
    consent: "I agree to my details being used to process and deliver this order.",
    placeOrder: "Confirm order",
    orderDone: "Radhe Radhe! Your order is received",
    orderDoneSub: "We will confirm your order on WhatsApp before dispatch. Order number:",
    pinBad: "We don't deliver to this pincode yet",
    pinOk: "Delivery available · 4–7 days",
    phoneBad: "Enter a valid 10-digit mobile number",
    required: "This is required",
    trust1: "Handcrafted by Vrindavan artisans",
    trust2: "Real, unedited photos",
    trust3: "Cash on Delivery",
    trust4: "Wrong size? Easy exchange",
    sample: "Sample products and illustrations: they will be replaced with real photos and videos.",
    explore: "Explore shringar",
    tryOn: "Try dressing up",
    brandPreview: "Name preview",
    footerNote: "All scenes are artistic depictions.",
    policies: ["Shipping policy", "Returns & exchange", "Privacy", "Grievance officer", "Contact us"],
    reduceMotion: "Pause animation",
    playMotion: "Play animation",
  },
};

export type Dict = (typeof dict)["hi"];
export const getDict = (l: Locale): Dict => dict[l];

export const brands = [
  { id: "yashoda", name: { hi: "यशोदा आँगन", en: "Yashoda Angan" } },
  { id: "gokul", name: { hi: "गोकुल गली", en: "Gokul Gali" } },
] as const;
export type BrandId = (typeof brands)[number]["id"];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Inline bilingual copy for page-specific text. */
export const h = (l: Locale, hi: string, en: string) => (l === "hi" ? hi : en);

export const FREE_SHIP_AT = 999;
export const SHIP_FEE = 79;
export const COD_FEE = 49;
export const shippingFor = (subtotal: number) => (subtotal === 0 || subtotal >= FREE_SHIP_AT ? 0 : SHIP_FEE);
