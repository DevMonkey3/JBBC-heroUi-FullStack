import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { pageMetadata, shareImage } from "@/config/seo";
import { Section } from "@/components/site/section";
import { Hero } from "@/components/site/home/hero";
import { NewsSection } from "@/components/site/home/news-section";
import { StatsStrip } from "@/components/site/home/stats-strip";
import { ServicesGrid } from "@/components/site/home/services-grid";
import { Achievements } from "@/components/site/home/achievements";
import { SupportPhotos } from "@/components/site/home/support-photos";
import { FiveReasons } from "@/components/site/home/five-reasons";
import { SixReasons } from "@/components/site/home/six-reasons";
import { Industries } from "@/components/site/home/industries";
import { BlogPreview } from "@/components/site/home/blog-preview";
import { CompanyIntro } from "@/components/site/home/company-intro";
import { ClientLogos } from "@/components/site/home/client-logos";

export const revalidate = 300;

export const metadata = pageMetadata("home", {
  // Home keeps the full brand title rather than the "%s | JBBC" template.
  title: { absolute: siteConfig.defaultTitle },
  openGraph: {
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    type: "website",
    siteName: siteConfig.legalNameJa,
    locale: siteConfig.locale,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
});

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.legalNameJa,
  alternateName: [siteConfig.name, siteConfig.legalName, siteConfig.brandEn],
  url: siteConfig.url,
  inLanguage: "ja",
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

const { address, licences, sendingOrg } = siteConfig;

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EmploymentAgency",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.legalNameJa,
  legalName: siteConfig.legalNameJa,
  alternateName: [siteConfig.name, siteConfig.legalName, siteConfig.brandEn],
  url: siteConfig.url,
  logo: `${siteConfig.url}/icon.png`,
  image: `${siteConfig.url}${siteConfig.ogImage}`,
  description: siteConfig.description,
  foundingDate: siteConfig.foundingDate,
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phoneJp,
  address: {
    "@type": "PostalAddress",
    addressCountry: "JP",
    postalCode: address.postalCode,
    addressRegion: address.region,
    addressLocality: address.locality,
    streetAddress: address.street,
  },
  areaServed: { "@type": "Country", name: "日本" },
  knowsAbout: [
    "バングラデシュ人材",
    "特定技能",
    "技能実習",
    "育成就労",
    "技術・人文知識・国際業務",
    "高度人材",
    "登録支援機関",
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: `有料職業紹介事業許可 ${licences.employmentAgency}`,
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: `登録支援機関 ${licences.registeredSupportOrg}`,
    },
  ],
  subOrganization: {
    "@type": "Organization",
    name: sendingOrg.name,
    alternateName: sendingOrg.short,
    url: sendingOrg.url,
    description: `バングラデシュ政府認定の送出機関（${sendingOrg.licence}）`,
  },
  sameAs: ["https://www.instagram.com/japanbanglabridge/"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: siteConfig.contact.phoneJp,
    email: siteConfig.contact.email,
    areaServed: "JP",
    availableLanguage: ["Japanese", "Bengali", "English"],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      <h1 className="sr-only">
        バングラデシュ人材・外国人材の採用支援｜{siteConfig.legalNameJa}（{siteConfig.name}）
      </h1>

      <Section inner="pt-5 md:pt-6">
        <Hero />
      </Section>

      <Section inner="pt-8 md:pt-10">
        <Suspense fallback={null}>
          <NewsSection />
        </Suspense>
      </Section>

      <Section inner="pt-8 md:pt-10">
        <StatsStrip />
      </Section>

      <Section inner="pt-8 md:pt-10">
        <ServicesGrid />
      </Section>

      <Section inner="pt-12 md:pt-16">
        <Achievements />
      </Section>

      <Section inner="pt-14 md:pt-16">
        <SupportPhotos />
      </Section>

      <Section inner="pt-8 md:pt-10">
        <FiveReasons />
      </Section>

      <Section bleed="bg-brand-soft mt-10 md:mt-12" inner="py-10 md:py-12">
        <SixReasons />
      </Section>

      <Section inner="pt-10 md:pt-12">
        <Industries />
      </Section>

      <Section inner="pt-10 md:pt-12">
        <Suspense fallback={null}>
          <BlogPreview />
        </Suspense>
      </Section>

      <Section inner="pt-12 md:pt-16">
        <CompanyIntro />
      </Section>

      <Section inner="py-12 md:py-16">
        <ClientLogos />
      </Section>
    </>
  );
}
