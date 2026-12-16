import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/config/seo";
import { sectors } from "@/content/sectors";
import { casesPage, caseCards } from "@/content/cases";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { BgTitle } from "@/components/site/bg-title";
import { CaseCard } from "@/components/site/cases/case-card";

export const metadata = pageMetadata("cases", {
  keywords: [
    "バングラデシュ人材",
    "バングラデシュ人材 事例",
    "バングラデシュ人材 導入実績",
    "バングラデシュ 特定技能 成功事例",
    "特定技能 航空 ビザ取得",
    "特定技能 介護 バングラデシュ",
    "JBBRA",
  ],
});

// Lets search engines read the case list as one collection of linked stories.
const listSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "バングラデシュ人材の導入実績・成功事例",
  itemListElement: caseCards.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${siteConfig.url}/cases/${c.id}`,
    name: c.title,
  })),
};

export default function CasesPage() {
  return (
    <Container className="pb-12 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
      />
      <PageHeader
        pill={casesPage.pill}
        title="バングラデシュ人材の導入実績"
        crumbs={[{ label: "導入実績" }]}
      />
      <BgTitle word={casesPage.bgWord} title={casesPage.title} />
      <p className="text-center leading-relaxed">
        {casesPage.intro[0]}
        <br />
        {casesPage.intro[1]}
      </p>
      <ul className="bg-brand-soft mt-5 grid grid-cols-1 gap-5 rounded-xl p-4 sm:p-8 md:grid-cols-2 lg:grid-cols-3">
        {caseCards.map((c) => (
          <li key={c.id}>
            <CaseCard item={c} />
          </li>
        ))}
      </ul>

      {/* Sector guides: case readers are usually choosing a field next */}
      <h2 className="mt-12 text-center text-xl font-bold md:text-2xl">
        分野別にバングラデシュ人材の採用を見る
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sectors.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/bangladesh-jinzai/${s.slug}`}
              className="border-brand hover:bg-brand-soft flex h-full items-center justify-between gap-2 rounded-xl border-2 bg-white p-4 font-bold transition-colors"
            >
              <span>バングラデシュ人材 × {s.name}</span>
              <ArrowRight className="text-brand size-5 shrink-0" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
