"use client";
import Link from "next/link";
import { useState } from "react";
import { byId, categories, collections, photoSrc, products, themes, type ThemeSlug } from "@/lib/catalog";
import { h, tr } from "@/lib/i18n";
import { KanhaFigure, ProductArt } from "./arts";
import { themeLook } from "./Hero";
import { ThemeStrip, Trust } from "./Sections";
import { useStore } from "./store";
import { Hero3D } from "./three/Lazy3D";
import type { Look3D } from "./three/Models";
import { Pic, ProductCard, SectionHead, Stars, Tilt } from "./ui";

const heroLooks: Record<ThemeSlug, { look: Look3D; sparkle: string; label: { hi: string; en: string } }> = {
  "makhan-chori": { look: { poshak: byId("poshak-peetambar").colors, mukut: byId("mukut-morpankh").colors, mala: true, bansuri: true }, sparkle: "#ffd166", label: { hi: "पीताम्बर", en: "Peetambar" } },
  "gau-charan": { look: { poshak: byId("poshak-morpankhi").colors, mukut: byId("mukut-morpankh").colors, mala: true, bansuri: true }, sparkle: "#8ef0c6", label: { hi: "मोरपंखी", en: "Morpankhi" } },
  raas: { look: { poshak: byId("poshak-gulabi").colors, mukut: byId("mukut-moti").colors, mala: true, bansuri: true }, sparkle: "#dfe7ff", label: { hi: "गुलाबी रास", en: "Gulabi Raas" } },
  utsav: { look: { poshak: byId("poshak-kesar").colors, mukut: byId("mukut-moti").colors, mala: true, bansuri: true }, sparkle: "#ffb347", label: { hi: "केसरिया उत्सव", en: "Kesariya Utsav" } },
};

function HomeHero() {
  const { lang } = useStore();
  const [slug, setSlug] = useState<ThemeSlug>("makhan-chori");
  const cur = heroLooks[slug];
  const fallback = (
    <KanhaFigure look={{ ...themeLook(themes.find((t) => t.slug === slug)!), prop: undefined, makhan: false }} className="kanha" />
  );
  return (
    <section className="h3" data-look={slug} aria-label={h(lang, "मुख्य", "Welcome")}>
      <div className="h3-bg" aria-hidden>
        <svg className="mandala" viewBox="-100 -100 200 200">
          {Array.from({ length: 24 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 15})`}>
              <path d="M0 -30 Q8 -55 0 -92 Q-8 -55 0 -30" />
              <circle cy="-62" r="3" />
            </g>
          ))}
          <circle r="28" />
          <circle r="96" />
        </svg>
      </div>
      <div className="h3-in wrap">
        <div className="h3-copy">
          <p className="eyebrow">{h(lang, "Vrindavan से · प्रेम से", "From Vrindavan · with love")}</p>
          <h1>
            {h(lang, "ठाकुर जी का", "Every shringar")}
            <br />
            <em>{h(lang, "हर श्रृंगार", "for Thakur ji")}</em>
          </h1>
          <p className="lede">
            {h(
              lang,
              "हाथ से बनी Laddu Gopal पोशाक, मुकुट, बांसुरी और मूर्तियाँ। घुमाकर देखें, अपनी पसंद से सजाएँ, घर पर Cash on Delivery पाएँ।",
              "Handmade Laddu Gopal poshak, mukut, bansuri and murtis. Turn them in 3D, dress them your way, pay Cash on Delivery at home.",
            )}
          </p>
          <div className="cta">
            <Link className="btn" href={`/${lang}/shop`}>{h(lang, "श्रृंगार खरीदें", "Shop shringar")}</Link>
            <Link className="btn ghost" href={`/${lang}/sajao`}>{h(lang, "3D में सजाएँ", "Dress up in 3D")}</Link>
          </div>
          <ul className="h3-proof">
            <li><Stars value={4.8} /> <span>{h(lang, "भक्तों की पसंद (sample)", "Loved by devotees (sample)")}</span></li>
            <li>{h(lang, "साइज़ 0–6", "Sizes 0–6")}</li>
            <li>{h(lang, "7 दिन साइज़ बदली", "7-day size exchange")}</li>
          </ul>
        </div>
        <div className="h3-stage">
          <Hero3D
            key="hero"
            look={cur.look}
            sparkle={cur.sparkle}
            fallback={fallback}
            label={h(lang, "3D Laddu Gopal, घुमाने के लिए खींचें", "3D Laddu Gopal, drag to turn")}
          />
          <p className="drag-hint" aria-hidden>{h(lang, "← खींचकर घुमाएँ →", "← drag to turn →")}</p>
          <div className="look-chips" role="group" aria-label={h(lang, "पोशाक बदलें", "Change poshak")}>
            {themes.map((t) => (
              <button key={t.slug} className={t.slug === slug ? "on" : ""} aria-pressed={t.slug === slug} onClick={() => setSlug(t.slug)}>
                <i style={{ background: `linear-gradient(135deg, ${heroLooks[t.slug].look.poshak[0]} 55%, ${heroLooks[t.slug].look.poshak[1]} 55%)` }} />
                {tr(heroLooks[t.slug].label, lang)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  const { lang } = useStore();
  return (
    <section className="band cats">
      <div className="wrap">
        <SectionHead kicker={h(lang, "श्रेणियाँ", "Categories")} title={h(lang, "सेवा की हर चीज़, एक जगह", "Everything for seva, in one place")} />
        <div className="cat-grid">
          {categories.map((c) => (
            <Tilt key={c.id} className="cat" max={12}>
              <Link href={`/${lang}/shop?cat=${c.id}`}>
                <span className="cat-art"><ProductArt kind={c.kind} colors={c.colors} /></span>
                <span className="cat-name">{tr(c.name, lang)}</span>
                <small>{products.filter((p) => p.category === c.id).length} {h(lang, "चीज़ें", "items")}</small>
              </Link>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

function Collections() {
  const { lang } = useStore();
  return (
    <section className="band cols">
      <div className="wrap">
        <SectionHead kicker={h(lang, "Collections", "Collections")} title={h(lang, "उत्सव के हिसाब से सजाएँ", "Dress for every festival")} />
        <div className="col-grid">
          {collections.map((c, i) => {
            const items = products.filter((p) => p.collections?.includes(c.id)).slice(0, 3);
            return (
              <Link key={c.id} href={`/${lang}/shop?col=${c.id}`} className={"col" + (i === 0 ? " big" : "")} style={{ "--c1": c.colors[0], "--c2": c.colors[1] } as React.CSSProperties}>
                {c.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="col-photo" src={photoSrc(c.photo)} alt="" loading="lazy" />
                ) : (
                  <div className="col-art" aria-hidden>
                    {items.map((p, j) => <ProductArt key={p.id} kind={p.kind} colors={p.colors} className={"ca ca" + j} />)}
                  </div>
                )}
                <div className="col-copy">
                  <span>{tr(c.name, lang)}</span>
                  <small>{tr(c.line, lang)}</small>
                  <b>{h(lang, "देखें →", "Explore →")}</b>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Rail({ title, kicker, list, href }: { title: string; kicker: string; list: typeof products; href: string }) {
  const { lang } = useStore();
  return (
    <section className="band">
      <div className="wrap">
        <SectionHead kicker={kicker} title={title} action={<Link className="link-under" href={href}>{h(lang, "सब देखें →", "View all →")}</Link>} />
        <div className="rail">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </div>
    </section>
  );
}

function SajaoTeaser() {
  const { lang } = useStore();
  const steps = [
    h(lang, "पोशाक का रंग चुनें", "Pick a poshak colour"),
    h(lang, "मुकुट, माला और बांसुरी जोड़ें", "Add mukut, mala and bansuri"),
    h(lang, "3D में घुमाकर देखें, set पर 10% छूट", "Turn it in 3D, get 10% off the set"),
  ];
  return (
    <section className="band teaser">
      <div className="wrap teaser-in">
        <div className="teaser-art" aria-hidden>
          <div className="spin3d">
            <KanhaFigure look={{ poshak: byId("poshak-morpankhi").colors, mukut: byId("mukut-morpankh").colors, mala: true, bansuri: true }} className="kanha" />
          </div>
          <div className="ring r1" /><div className="ring r2" />
        </div>
        <div>
          <p className="eyebrow">{h(lang, "नया · 3D Studio", "New · 3D Studio")}</p>
          <h2>{h(lang, "अपने Laddu Gopal को 3D में सजाओ", "Dress your Laddu Gopal in 3D")}</h2>
          <ol className="steps">{steps.map((s, i) => <li key={i}><b>{i + 1}</b>{s}</li>)}</ol>
          <Link className="btn" href={`/${lang}/sajao`}>{h(lang, "Studio खोलें", "Open the studio")}</Link>
        </div>
      </div>
    </section>
  );
}

function SizeGuidePromo() {
  const { lang } = useStore();
  return (
    <section className="band sizepromo">
      <div className="wrap sizepromo-in">
        <div>
          <p className="eyebrow">{h(lang, "साइज़ guide", "Size guide")}</p>
          <h2>{h(lang, "साइज़ को लेकर उलझन? 30 सेकंड में पता करें", "Unsure of the size? Find it in 30 seconds")}</h2>
          <p className="sub">
            {h(lang, "हर दुकान का साइज़ chart अलग होता है। हमारा chart इंच में नापा हुआ है: आधार से सिर तक, मुकुट छोड़कर। ग़लत निकले तो 7 दिन में बदली।", "Every seller's chart is different. Ours is measured in inches, base to head, crown excluded. Wrong fit? Exchange within 7 days.")}
          </p>
          <Link className="btn small" href={`/${lang}/policy/size-guide`}>{h(lang, "साइज़ chart देखें", "See the size chart")}</Link>
        </div>
        <div className="ruler" aria-hidden>
          {["0", "1", "2", "3", "4", "5", "6"].map((s, i) => (
            <div key={s} style={{ height: `${30 + i * 10}%` }}><span>{s}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

const reviews = [
  { name: "Sunita, Indore", hi: "पोशाक की सिलाई बहुत नरम है, ठाकुर जी पर सुंदर लगी। Size chart एकदम सही निकला।", en: "The stitching is so soft and it looks beautiful on Thakur ji. The size chart was spot on.", p: "poshak-peetambar" },
  { name: "Rahul, Jaipur", hi: "3D में मुकुट घुमाकर देखा, असल में भी वैसा ही निकला। COD से मंगाया, कोई झंझट नहीं।", en: "I turned the mukut in 3D and the real one looked the same. Ordered COD, no hassle.", p: "mukut-morpankh" },
  { name: "Meera, Vrindavan", hi: "Janmashtami के लिए पूरा set लिया, 10% छूट भी मिली। WhatsApp पर order confirm हुआ।", en: "Took the full set for Janmashtami with 10% off. The order was confirmed on WhatsApp.", p: "poshak-kesar" },
];

function Reviews() {
  const { lang } = useStore();
  return (
    <section className="band reviews">
      <div className="wrap">
        <SectionHead kicker={h(lang, "भक्तों के शब्द", "From devotees")} title={h(lang, "राधे राधे, आपके प्रेम के लिए", "Radhe Radhe, thank you for the love")} sub={h(lang, "Demo के लिए sample reviews", "Sample reviews for the demo")} />
        <div className="rev-grid">
          {reviews.map((r) => {
            const p = byId(r.p);
            return (
              <figure key={r.name} className="rev">
                <Stars value={5} />
                <blockquote>“{h(lang, r.hi, r.en)}”</blockquote>
                <figcaption>
                  <Pic p={p} className="thumb" />
                  <span><b>{r.name}</b><small>{tr(p.name, lang)}</small></span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Story() {
  const { lang } = useStore();
  return (
    <section className="band story">
      <div className="wrap story-in">
        <div className="story-art" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoSrc("pichwai-kadamb")} alt="" loading="lazy" />
        </div>
        <div>
          <p className="eyebrow">{h(lang, "हमारी कहानी", "Our story")}</p>
          <h2>{h(lang, "Loi Bazaar की गलियों से आपके मंदिर तक", "From the lanes of Loi Bazaar to your home temple")}</h2>
          <p className="sub">
            {h(lang, "हर पोशाक Vrindavan के कारीगर परिवारों के हाथ से बनती है। हम असली photo दिखाते हैं, साइज़ इंच में बताते हैं, और dispatch से पहले WhatsApp पर आपसे बात करते हैं।", "Every poshak is made by artisan families in Vrindavan. We show real photos, list sizes in inches, and speak to you on WhatsApp before dispatch.")}
          </p>
          <Link className="link-under" href={`/${lang}/about`}>{h(lang, "पूरी कहानी पढ़ें →", "Read our story →")}</Link>
        </div>
      </div>
    </section>
  );
}

function WhatsAppCta() {
  const { lang, say } = useStore();
  const [phone, setPhone] = useState("");
  return (
    <section className="band wa">
      <div className="wrap wa-in">
        <div>
          <h2>{h(lang, "उत्सव की नई पोशाक सबसे पहले पाएँ", "Get new festival poshak first")}</h2>
          <p>{h(lang, "Janmashtami, Holi और Sawan के launch की ख़बर WhatsApp पर। महीने में 2 message से ज़्यादा नहीं।", "Launch alerts for Janmashtami, Holi and Sawan on WhatsApp. Never more than 2 messages a month.")}</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!/^[6-9]\d{9}$/.test(phone)) return say(h(lang, "10 अंकों का सही नंबर लिखें", "Enter a valid 10-digit number"));
            setPhone("");
            say(h(lang, "राधे राधे! आप list में जुड़ गए (demo)", "Radhe Radhe! You're on the list (demo)"));
          }}
        >
          <span>+91</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="numeric" placeholder="98xxxxxxxx" aria-label={h(lang, "WhatsApp नंबर", "WhatsApp number")} />
          <button className="btn" type="submit">{h(lang, "जुड़ें", "Join")}</button>
        </form>
      </div>
    </section>
  );
}

export function HomePage() {
  const { lang } = useStore();
  const best = products.filter((p) => p.badge === "bestseller" || p.badge === "festival");
  const fresh = products.filter((p) => p.badge === "new" || p.badge === "handmade");
  return (
    <>
      <HomeHero />
      <Trust />
      <Categories />
      <Rail kicker={h(lang, "सबसे ज़्यादा पसंद", "Bestsellers")} title={h(lang, "भक्तों की पहली पसंद", "Devotees' favourites")} list={best} href={`/${lang}/shop?sort=popular`} />
      <Collections />
      <ThemeStrip />
      <SajaoTeaser />
      <Rail kicker={h(lang, "नया आया", "New arrivals")} title={h(lang, "इस हफ़्ते नया", "New this week")} list={fresh} href={`/${lang}/shop?sort=new`} />
      <SizeGuidePromo />
      <Reviews />
      <Story />
      <WhatsAppCta />
    </>
  );
}
