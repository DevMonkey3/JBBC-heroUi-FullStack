import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { pageSeo } from "@/config/seo";
import { getPublishedSeminarSlugs } from "@/server/queries/seminars";
import { getPublishedPosts } from "@/server/queries/blog";
import { getNotices } from "@/server/queries/notices";
import { caseCards } from "@/content/cases";
import { sectors } from "@/content/sectors";

/**
 * When the fixed pages' content last changed. A lastmod that is always "now"
 * teaches Google to ignore it, so bump this by hand with content edits.
 */
const STATIC_CONTENT_UPDATED = new Date("2026-12-17");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = Object.values(pageSeo).map((page) => ({
    url: `${siteConfig.url}${page.path}`,
    lastModified: STATIC_CONTENT_UPDATED,
    changeFrequency: page.path === "/" ? "weekly" : "monthly",
    priority:
      page.path === "/"
        ? 1
        : page.path === "/bangladesh-jinzai"
          ? 0.9
          : page.path === "/privacy"
            ? 0.3
            : 0.7,
  }));

  const [seminars, posts, notices] = await Promise.all([
    getPublishedSeminarSlugs().catch(() => []),
    getPublishedPosts().catch(() => []),
    getNotices().catch(() => []),
  ]);
  const seminarPages: MetadataRoute.Sitemap = seminars.map((s) => ({
    url: `${siteConfig.url}/seminar/${encodeURIComponent(s.slug)}`,
    lastModified: s.updatedAt ?? s.publishedAt,
    changeFrequency: "weekly",
    priority: 0.6,
  }));
  const postPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${siteConfig.url}/blog/${encodeURIComponent(p.slug)}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  const noticePages: MetadataRoute.Sitemap = notices
    .filter((n) => n.type !== "seminar")
    .map((n) => ({
      url: `${siteConfig.url}/notices/${encodeURIComponent(n.slug)}`,
      lastModified: new Date(n.publishedAt),
      changeFrequency: "monthly",
      priority: 0.5,
    }));

  const casePages: MetadataRoute.Sitemap = caseCards.map((c) => ({
    url: `${siteConfig.url}/cases/${c.id}`,
    lastModified: STATIC_CONTENT_UPDATED,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const sectorPages: MetadataRoute.Sitemap = sectors.map((s) => ({
    url: `${siteConfig.url}/bangladesh-jinzai/${s.slug}`,
    lastModified: STATIC_CONTENT_UPDATED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...sectorPages,
    ...casePages,
    ...seminarPages,
    ...postPages,
    ...noticePages,
  ];
}
