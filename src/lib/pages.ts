import type { Text } from "./i18n";

// Draft policy copy for the demo. The client must review it (and fill the placeholders in [brackets])
// before launch; the grievance section follows the Consumer Protection (E-Commerce) Rules, 2020.
export type Policy = { slug: string; title: Text; body: { h?: Text; p: Text }[] };

const T = (hi: string, en: string): Text => ({ hi, en });

export const policies: Policy[] = [
  {
    slug: "shipping",
    title: T("Shipping और Cash on Delivery", "Shipping & Cash on Delivery"),
    body: [
      { p: T("हम पूरे भारत में ship करते हैं। Order 2–3 कामकाजी दिनों में dispatch होता है और 4–7 दिनों में पहुँचता है।", "We ship across India. Orders are dispatched in 2–3 working days and arrive in 4–7 days.") },
      { h: T("शुल्क", "Charges"), p: T("₹999 से ऊपर के order पर shipping free है, इससे कम पर ₹79। Cash on Delivery पर ₹49 अलग से लगता है।", "Shipping is free above ₹999 and ₹79 below that. Cash on Delivery has an extra ₹49 fee.") },
      { h: T("WhatsApp confirmation", "WhatsApp confirmation"), p: T("हर COD order को dispatch से पहले WhatsApp पर confirm किया जाता है। 24 घंटे में जवाब न मिले तो हम एक बार call करते हैं।", "Every COD order is confirmed on WhatsApp before dispatch. If we hear nothing within 24 hours, we call once.") },
    ],
  },
  {
    slug: "returns",
    title: T("Return और साइज़ बदली", "Returns & size exchange"),
    body: [
      { p: T("बिना इस्तेमाल की, tag लगी पोशाक और मुकुट का साइज़ delivery के 7 दिनों के अंदर बदला जा सकता है।", "Unused poshak and mukut with tags can be exchanged for another size within 7 days of delivery.") },
      { h: T("टूटा या ग़लत सामान", "Damaged or wrong item"), p: T("मूर्ति या कोई सामान टूटा मिले तो 48 घंटे के अंदर unboxing video WhatsApp पर भेजें। हम मुफ़्त में नया भेजेंगे।", "If a murti or item arrives damaged, send the unboxing video on WhatsApp within 48 hours and we will send a free replacement.") },
      { h: T("जो वापस नहीं होता", "Not returnable"), p: T("Custom order, इस्तेमाल हुई पोशाक और पूजा की खाने-पीने की चीज़ें वापस नहीं होतीं।", "Custom orders, used poshak and consumable puja items cannot be returned.") },
    ],
  },
  {
    slug: "size-guide",
    title: T("Laddu Gopal साइज़ guide", "Laddu Gopal size guide"),
    body: [
      { p: T("Laddu Gopal जी को आधार (बैठने की जगह) से सिर के ऊपर तक नापें, मुकुट छोड़कर। नीचे के chart से साइज़ चुनें। दो साइज़ के बीच हों तो बड़ा साइज़ लें।", "Measure Laddu Gopal ji from the base to the top of the head, without the crown. Pick the size from the chart below. If between sizes, choose the larger one.") },
    ],
  },
  {
    slug: "privacy",
    title: T("Privacy नीति", "Privacy policy"),
    body: [
      { p: T("हम सिर्फ़ order पूरा करने के लिए आपका नाम, फ़ोन, पता और pincode लेते हैं। यह जानकारी courier partner के साथ ही साझा होती है।", "We collect your name, phone, address and pincode only to fulfil your order. It is shared only with our courier partner.") },
      { h: T("आपके अधिकार", "Your rights"), p: T("Digital Personal Data Protection Act, 2023 के तहत आप अपनी जानकारी देखने, सुधारने या मिटाने को कह सकते हैं। [email] पर लिखें।", "Under the Digital Personal Data Protection Act, 2023 you can ask to see, correct or erase your data. Write to [email].") },
    ],
  },
  {
    slug: "terms",
    title: T("नियम और शर्तें", "Terms of use"),
    body: [
      { p: T("सभी दाम भारतीय रुपये में हैं और टैक्स शामिल हैं। हाथ से बने सामान में रंग और डिज़ाइन में थोड़ा अंतर हो सकता है।", "All prices are in Indian rupees and include taxes. Handmade items may vary slightly in colour and design.") },
      { p: T("Website के scenes और 3D models कलात्मक चित्रण हैं। Product की असली photo product page पर दी जाती है।", "The scenes and 3D models on this site are artistic depictions. Real product photos are shown on each product page.") },
    ],
  },
  {
    slug: "grievance",
    title: T("शिकायत अधिकारी", "Grievance officer"),
    body: [
      { p: T("Consumer Protection (E-Commerce) Rules, 2020 के अनुसार:", "As required by the Consumer Protection (E-Commerce) Rules, 2020:") },
      { h: T("संपर्क", "Contact"), p: T("नाम: [शिकायत अधिकारी का नाम] · Email: [email] · फ़ोन: [नंबर] · पता: [व्यवसाय का पता], Vrindavan, उत्तर प्रदेश", "Name: [Grievance officer name] · Email: [email] · Phone: [number] · Address: [business address], Vrindavan, Uttar Pradesh") },
      { h: T("समय-सीमा", "Timelines"), p: T("हम 48 घंटे में शिकायत की पावती देते हैं और एक महीने के अंदर समाधान करते हैं।", "We acknowledge complaints within 48 hours and resolve them within one month.") },
    ],
  },
  {
    slug: "contact",
    title: T("हमसे संपर्क", "Contact us"),
    body: [
      { p: T("WhatsApp: [नंबर] (सुबह 9 से शाम 7, सोमवार–शनिवार) · Email: [email]", "WhatsApp: [number] (9 am–7 pm, Mon–Sat) · Email: [email]") },
      { p: T("पता: [व्यवसाय का पता], Loi Bazaar के पास, Vrindavan, उत्तर प्रदेश 281121 · GSTIN: [GSTIN]", "Address: [business address], near Loi Bazaar, Vrindavan, Uttar Pradesh 281121 · GSTIN: [GSTIN]") },
    ],
  },
];

policies.push({
  slug: "credits",
  title: T("Photo credits", "Photo credits"),
  body: [
    { p: T("इस demo की कुछ photos Wikimedia Commons से free license (CC BY, CC BY-SA, Public domain) के तहत ली गई हैं। ये प्रतिनिधि photos हैं, हमारे अपने stock की नहीं। Launch से पहले इन्हें असली product photos से बदला जाएगा।", "Some photos in this demo come from Wikimedia Commons under free licences (CC BY, CC BY-SA, public domain). They are representative photos, not of our own stock, and will be replaced with real product photos before launch.") },
    { p: T("CC BY-SA photos को crop किया गया है; बदले हुए versions भी उसी license के तहत उपलब्ध हैं।", "CC BY-SA photos have been cropped; the adapted versions are shared under the same licence.") },
  ],
});

export const getPolicy = (slug: string) => policies.find((p) => p.slug === slug);
