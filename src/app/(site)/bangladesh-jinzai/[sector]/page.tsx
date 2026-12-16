/**
 * Sector guide: /bangladesh-jinzai/<slug> (介護, 建設, 航空, IT).
 *
 * Content lives in src/content/sectors.ts. Each page targets
 * "バングラデシュ人材 + <分野>" searches, links up to the pillar page
 * /bangladesh-jinzai and across to the matching success stories in /cases.
 * Pages are built once at deploy (dynamicParams = false), so they cost the
 * server nothing per visit; images come from the CDN.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { shareImage, withBrand } from "@/config/seo";
import { variantUrl } from "@/config/cdn";
import { sectors, getSector } from "@/content/sectors";
import { caseCards } from "@/content/cases";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { CdnImage } from "@/components/site/cdn-image";
import { CtaButton } from "@/components/site/cta-button";
import { CaseCard } from "@/components/site/cases/case-card";
import { FaqAccordion } from "@/components/site/faq-accordion";

type Props = { params: Promise<{ sector: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return sectors.map((s) => ({ sector: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSector((await params).sector);
  if (!s) return {};
  const url = `${siteConfig.url}/bangladesh-jinzai/${s.slug}`;
  // Social apps (Facebook, LINE, X) do not all show AVIF, so share the WebP copy.
  const photo = variantUrl(s.image, 1200);
  return {
    title: s.seoTitle,
    description: s.description,
    keywords: ["バングラデシュ人材", `バングラデシュ人材 ${s.name}`, ...s.keywords],
    alternates: { canonical: url },
    openGraph: {
      title: withBrand(s.seoTitle),
      description: s.description,
      url,
      type: "article",
      siteName: siteConfig.legalNameJa,
      locale: siteConfig.locale,
      images: [{ url: photo, alt: s.imageAlt }, shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: withBrand(s.seoTitle),
      description: s.description,
      images: [photo],
    },
  };
}

const h2 = "text-2xl font-bold md:text-3xl";

export default async function SectorPage({ params }: Props) {
  const s = getSector((await params).sector);
  if (!s) notFound();

  const cases = s.caseIds
    .map((id) => caseCards.find((c) => c.id === id))
    .filter((c) => c !== undefined);
  const others = sectors.filter((o) => o.slug !== s.slug);

  const url = `${siteConfig.url}/bangladesh-jinzai/${s.slug}`;
  // Structured data: the service this page offers, and its FAQ.
  // (PageHeader already outputs the BreadcrumbList.)
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      serviceType: `バングラデシュ人材の紹介（${s.name}）`,
      description: s.description,
      url,
      provider: { "@id": `${siteConfig.url}/#organization` },
      areaServed: { "@type": "Country", name: "日本" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Container>
        <PageHeader
          pill={s.name}
          title={s.title}
          crumbs={[
            { label: "バングラデシュ人材の採用", href: "/bangladesh-jinzai" },
            { label: s.name },
          ]}
        />
        <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md">
            <CdnImage
              path={s.image}
              alt={s.imageAlt}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[center_25%]"
            />
          </div>
          <p className="leading-relaxed text-gray-700 md:text-lg">{s.lead}</p>
        </div>
      </Container>

      {/* Why Bangladeshi workers suit this sector */}
      <Container className="py-12 md:py-16">
        <h2 className={`${h2} mb-8 text-center`}>{s.name}分野でバングラデシュ人材が選ばれる理由</h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {s.reasons.map((r, i) => (
            <li key={r.title} className="rounded-xl border bg-white p-5 shadow-sm">
              <p className="text-brand text-sm font-bold">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-lg font-bold">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{r.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      {/* Visa routes */}
      <div className="bg-brand-soft/60 py-12 md:py-16">
        <Container>
          <h2 className={`${h2} mb-8 text-center`}>使える在留資格と要件</h2>
          <div className="grid gap-5 lg:grid-cols-3">
            {s.routes.map((r) => (
              <article
                key={r.name}
                className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5"
              >
                <h3 className="text-xl font-bold">{r.name}</h3>
                <ul className="mt-4 space-y-2">
                  {r.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="text-brand mt-0.5 size-4 shrink-0" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </div>

      {/* Employer checklist + JBBC support */}
      <Container className="grid gap-8 py-12 md:grid-cols-2 md:py-16">
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold md:text-2xl">受入れ企業様の準備</h2>
          <ul className="mt-3 space-y-2">
            {s.employer.map((e) => (
              <li key={e} className="flex items-start gap-2 text-sm text-gray-700 md:text-base">
                <CheckCircle2 className="text-brand mt-0.5 size-4 shrink-0" aria-hidden />
                {e}
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold md:text-2xl">JBBC・JBBRAのサポート</h2>
          <ul className="mt-3 space-y-2">
            {s.support.map((e) => (
              <li key={e} className="flex items-start gap-2 text-sm text-gray-700 md:text-base">
                <CheckCircle2 className="text-brand mt-0.5 size-4 shrink-0" aria-hidden />
                {e}
              </li>
            ))}
          </ul>
          <a
            href={siteConfig.sendingOrg.url}
            target="_blank"
            rel="noopener"
            className="text-brand mt-4 inline-flex items-center gap-1 text-sm font-semibold hover:underline"
          >
            政府認定送出機関JBBRA（{siteConfig.sendingOrg.licence}）について
            <ArrowRight className="size-4" aria-hidden />
          </a>
        </section>
      </Container>

      {/* Success stories in this sector */}
      {cases.length > 0 && (
        <div className="bg-brand-soft/60 py-12 md:py-16">
          <Container>
            <h2 className={`${h2} mb-6 text-center`}>{s.name}分野の実績</h2>
            <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {cases.map((c) => (
                <li key={c.id}>
                  <CaseCard item={c} />
                </li>
              ))}
            </ul>
          </Container>
        </div>
      )}

      {/* FAQ */}
      <Container className="py-12 md:py-16">
        <h2 className={`${h2} mb-6 text-center`}>{s.name}分野のよくある質問</h2>
        <div className="mx-auto max-w-4xl">
          <FaqAccordion items={s.faq} />
        </div>
      </Container>

      {/* Other sectors + back to the pillar page */}
      <Container className="pb-12 md:pb-16">
        <h2 className="mb-4 text-center text-xl font-bold">ほかの分野を見る</h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/bangladesh-jinzai/${o.slug}`}
                className="border-brand text-brand hover:bg-brand inline-block rounded-full border px-4 py-2 text-sm font-semibold hover:text-white"
              >
                バングラデシュ人材 × {o.name}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/bangladesh-jinzai"
              className="bg-brand inline-block rounded-full px-4 py-2 text-sm font-semibold text-white"
            >
              バングラデシュ人材の採用ガイド
            </Link>
          </li>
        </ul>
      </Container>

      <div className="bg-brand-dark py-12 text-center text-white md:py-14">
        <Container>
          <h2 className="text-2xl font-bold md:text-3xl">
            {s.name}分野のバングラデシュ人材採用をご相談ください
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <CtaButton href="/contact" size="lg">
              お問い合わせ
            </CtaButton>
            <CtaButton href="/download" size="lg" variant="outline">
              資料をダウンロード
            </CtaButton>
          </div>
          <p className="mt-8 text-xs text-white/70">
            出典:{" "}
            {s.sources.map((src, i) => (
              <span key={src.href}>
                {i > 0 && " ／ "}
                <a href={src.href} target="_blank" rel="noopener noreferrer" className="underline">
                  {src.label}
                </a>
              </span>
            ))}
          </p>
        </Container>
      </div>
    </>
  );
}
