import type { MetadataRoute } from 'next';
import { CASE_STUDIES } from '@/content/cases';
import { INSIGHT_STORIES } from '@/content/insights';
import { LEGAL_POLICIES } from '@/content/legal';
import { PROGRAMS } from '@/content/programs';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: '2026-12-07',
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/case-studies`,
      lastModified: '2026-11-22',
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/programs`,
      lastModified: '2026-12-08',
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/pricing`,
      lastModified: '2026-12-08',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: '2026-12-08',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/insights`,
      lastModified: '2026-11-22',
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: '2026-12-08',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/careers`,
      lastModified: '2026-12-08',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/brand`,
      lastModified: '2026-12-07',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: '2026-12-08',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/sitemap`,
      lastModified: '2026-12-08',
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/accessibility`,
      lastModified: '2026-12-07',
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: LEGAL_POLICIES.privacy.updatedAt,
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: LEGAL_POLICIES.terms.updatedAt,
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/cookies`,
      lastModified: LEGAL_POLICIES.cookies.updatedAt,
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/refund-policy`,
      lastModified: LEGAL_POLICIES['refund-policy'].updatedAt,
      changeFrequency: 'yearly',
      priority: 0.8,
    },
  ];

  const caseEntries: MetadataRoute.Sitemap = CASE_STUDIES.map((c) => ({
    url: `${SITE_URL}/case-studies/${c.slug}`,
    lastModified: c.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const programEntries: MetadataRoute.Sitemap = PROGRAMS.map((p) => ({
    url: `${SITE_URL}/programs/${p.slug}`,
    lastModified: p.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const insightEntries: MetadataRoute.Sitemap = INSIGHT_STORIES.map((s) => ({
    url: `${SITE_URL}/insights/${s.slug}`,
    lastModified: s.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticEntries, ...caseEntries, ...programEntries, ...insightEntries];
}
