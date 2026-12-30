import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SizeTable } from "@/components/ProductPage";
import { photoPage, photos, type PhotoId } from "@/lib/catalog";
import { h, hasLocale, locales, tr } from "@/lib/i18n";
import { getPolicy, policies } from "@/lib/pages";

export function generateStaticParams() {
  return locales.flatMap((lang) => policies.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/policy/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getPolicy(slug);
  return p && hasLocale(lang) ? { title: tr(p.title, lang) } : {};
}

export default async function Policy({ params }: PageProps<"/[lang]/policy/[slug]">) {
  const { lang, slug } = await params;
  const p = getPolicy(slug);
  if (!hasLocale(lang) || !p) notFound();
  return (
    <div className="wrap prose-page">
      <nav className="crumbs" aria-label="breadcrumb">
        <Link href={`/${lang}`}>Home</Link> / <span>{tr(p.title, lang)}</span>
      </nav>
      <div className="prose-grid">
        <aside className="prose-nav">
          {policies.map((x) => (
            <Link key={x.slug} href={`/${lang}/policy/${x.slug}`} aria-current={x.slug === slug ? "page" : undefined}>
              {tr(x.title, lang)}
            </Link>
          ))}
        </aside>
        <article className="prose">
          <h1 className="page-h">{tr(p.title, lang)}</h1>
          {p.body.map((b, i) => (
            <section key={i}>
              {b.h && <h2>{tr(b.h, lang)}</h2>}
              <p>{tr(b.p, lang)}</p>
            </section>
          ))}
          {slug === "size-guide" && <SizeTable />}
          {slug === "credits" && (
            <ul className="credits">
              {(Object.keys(photos) as PhotoId[]).map((id) => (
                <li key={id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/products/${id}.webp`} alt="" loading="lazy" />
                  <span>
                    <a href={photoPage(id)} target="_blank" rel="noopener noreferrer">{photos[id].file}</a>
                    <small>{photos[id].author} · {photos[id].license}</small>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="note">{h(lang, "Demo के लिए draft copy, launch से पहले client इसकी समीक्षा करें।", "Draft copy for the demo; to be reviewed before launch.")}</p>
        </article>
      </div>
    </div>
  );
}
