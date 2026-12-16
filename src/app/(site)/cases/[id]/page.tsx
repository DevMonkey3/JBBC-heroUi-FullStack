import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { shareImage } from "@/config/seo";
import { cdn } from "@/config/cdn";
import { caseCards, caseStories, caseDetailText } from "@/content/cases";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { CdnImage } from "@/components/site/cdn-image";
import { CtaButton } from "@/components/site/cta-button";
import { CaseCard } from "@/components/site/cases/case-card";

type Props = { params: Promise<{ id: string }> };

// Every case is pre-rendered at build time; unknown ids 404 without a render.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStories.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const story = caseStories.find((c) => c.id === id);
  if (!story) return { title: "導入実績" };
  const url = `${siteConfig.url}/cases/${id}`;
  const description = `${story.excerpt}。${story.sections[2]?.body ?? ""}`.slice(0, 120);
  const title = `${story.title}｜導入実績`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: siteConfig.legalNameJa,
      locale: siteConfig.locale,
      images: [{ url: cdn(story.image), alt: story.alt }, shareImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [cdn(story.image)] },
  };
}

export default async function CaseDetailPage({ params }: Props) {
  const { id } = await params;
  const story = caseStories.find((c) => c.id === id);
  if (!story) notFound();
  const t = caseDetailText;
  const related = caseCards.filter((c) => c.id !== id).slice(0, 3);

  return (
    <Container className="pb-12 md:pb-16">
      <PageHeader
        pill="solution"
        title={story.title}
        crumbs={[{ label: "導入実績", href: "/cases" }, { label: story.title }]}
      />

      <div className="grid gap-6 rounded-lg bg-white p-4 md:grid-cols-2 md:gap-8 md:p-8">
        <div className="bg-brand-soft relative aspect-[4/5] overflow-hidden rounded-lg shadow-md md:aspect-[5/4]">
          <CdnImage
            path={story.image}
            alt={story.alt}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain"
          />
        </div>
        <div>
          <span className="border-brand text-brand inline-block rounded-2xl border bg-white px-2 py-1 text-xs">
            {story.tag}
          </span>
          <p className="mt-2 text-lg font-semibold">{story.excerpt}</p>
          <h2 className="mt-4 mb-2 text-2xl font-bold">プロフィール</h2>
          <dl className="border-t border-gray-400 py-2">
            {story.profile.map(([k, v]) => (
              <div key={k} className="flex gap-3 py-1">
                <dt className="w-28 shrink-0 font-bold">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <a
            href={story.source}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand mt-3 inline-flex items-center gap-1 text-sm font-semibold hover:underline"
          >
            {t.sourceLabel}
            <ExternalLink className="size-4" aria-hidden />
          </a>
        </div>
      </div>

      <div className="bg-brand-soft/60 mt-6 rounded-lg p-6 md:rounded-tl-[120px] md:rounded-br-[120px] md:p-12 lg:p-20">
        <span className="bg-brand-dark inline-block rounded-tl-[10px] rounded-br-[10px] px-2 py-1 text-lg text-white">
          solution
        </span>
        {story.sections.map((s) => (
          <section key={s.heading} className="mt-6">
            <h2 className="text-2xl font-bold md:text-3xl">{s.heading}</h2>
            <h3 className="text-brand mt-1 text-lg font-semibold">{s.sub}</h3>
            <p className="mt-2 text-sm leading-relaxed md:text-base">{s.body}</p>
          </section>
        ))}
      </div>

      <h2 className="mt-10 text-center text-2xl font-bold">{t.relatedHeading}</h2>
      <ul className="mt-5 grid grid-cols-1 gap-5 p-4 sm:p-8 md:grid-cols-2 lg:grid-cols-3">
        {related.map((c) => (
          <li key={c.id}>
            <CaseCard item={c} soft />
          </li>
        ))}
      </ul>
      <div className="text-center">
        <CtaButton href={t.cta.href} variant="brand" size="lg">
          {t.cta.label}
        </CtaButton>
      </div>
    </Container>
  );
}
