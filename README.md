# Kanha Leela Store

Krishna/Radha (Kanha ji) थीम वाला e-commerce store: Laddu Gopal पोशाक, श्रृंगार, मूर्तियाँ, पूजा सामग्री, भक्तों के वस्त्र और Pichwai decor। India के लिए, सिर्फ़ Cash on Delivery।

## अभी क्या बना है (v2: पूरा store demo)
- Home: 3D hero (घुमाने वाले Laddu Gopal), categories, bestsellers, collections, लीला worlds, reviews (sample)
- Shop: filters (category, collection, दाम, साइज़), sort, search ("/" दबाएँ)
- Product page: photo / 3D viewer / illustration, साइज़ chart, pincode check, "पूरा श्रृंगार" pairs
- 3D सजाओ studio (`/hi/sajao`), cart, 2-step COD checkout, wishlist
- About और policy pages (shipping, returns, size guide, privacy, terms, grievance, photo credits): draft, वकील से check करवाएँ
- 4 लीला themes (`/hi/leela/...`), Hindi/English, brand नाम preview (footer में)
- 64 products: नाम, दाम और साइज़ India के Laddu Gopal stores के आम market range पर; description अपने शब्दों में

## Photos
`public/products/` की photos Wikimedia Commons की free-license (CC BY / CC BY-SA / Public domain) प्रतिनिधि photos हैं, हमारे stock की नहीं। Credit product page और `/hi/policy/credits` पर है (`src/lib/catalog.ts` का `photos`)। Launch से पहले client की असली photos लगाएँ। जिन products की photo नहीं है, उन पर 3D model / illustration दिखता है।

## Run
```bash
npm install
npm run dev
```
फिर http://localhost:3000 खोलें।

## आगे
1. Supabase backend: products, orders, admin panel (`/admin`), WhatsApp order confirmation
2. AI videos/images से scenes बदलना: देखें [docs/ai-prompts.md](docs/ai-prompts.md)
3. असली product photos, policies की legal review, Cloudflare (या Vercel Pro) पर production deploy
