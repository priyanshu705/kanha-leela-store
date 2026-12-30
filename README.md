# Kanha Leela Store

Krishna/Radha (Kanha ji) थीम वाला e-commerce store: Laddu Gopal पोशाक, श्रृंगार, मूर्तियाँ, पूजा सामग्री, भक्तों के वस्त्र और Pichwai decor। India के लिए, सिर्फ़ Cash on Delivery।

## अभी क्या बना है (MVP slice 1)
- चार लीला themes, हर एक का अपना animated scene और रंग: `/hi` (माखन चोरी), `/hi/leela/gau-charan`, `/hi/leela/raas`, `/hi/leela/utsav`
- Shop the look: कान्हा जी के मुकुट, पोशाक, बांसुरी, माला पर hotspots, और नीचे "इस लीला का श्रृंगार" row
- "अपने Laddu Gopal को सजाओ" configurator, set पर 10% छूट
- Hindi/English (`/hi`, `/en`), बांसुरी music toggle (Web Audio), brand नाम preview (यशोदा आँगन / गोकुल गली)
- Cart और COD checkout (pincode/phone check, ₹49 COD fee)। Orders अभी browser में save होते हैं, backend बाकी है।

## Run
```bash
npm install
npm run dev
```
फिर http://localhost:3000 खोलें।

## आगे
1. Supabase backend: products, orders, admin panel (`/admin`), WhatsApp order confirmation
2. AI videos/images से scenes बदलना: देखें [docs/ai-prompts.md](docs/ai-prompts.md)
3. असली product photos, policy pages, Cloudflare (या Vercel Pro) पर deploy
