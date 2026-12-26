import type { MetadataRoute } from 'next';
import { CASE_STUDIES } from '@/content/cases';
import { INSIGHT_STORIES } from '@/content/insights';
import { LEGAL_POLICIES } from '@/content/legal';
import { PROGRAMS } from '@/content/programs';
import { SITE_URL } from '@/lib/site';
import { readWorkManifest } from '@/lib/workManifest';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: '2026-12-17',
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/case-studies`,
      lastModified: '2026-12-17',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/programs`,
      lastModified: '2026-12-10',
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: '2026-12-10',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/insights`,
      lastModified: '2026-12-17',
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: '2026-12-10',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/careers`,
      lastModified: '2026-12-10',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/brand`,
      lastModified: '2026-12-10',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/brand/social`,
      lastModified: '2026-12-18',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: '2026-12-10',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/sitemap`,
      lastModified: '2026-12-10',
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/accessibility`,
      lastModified: '2026-12-08',
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: LEGAL_POLICIES.privacy.updatedAt,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: LEGAL_POLICIES.terms.updatedAt,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/cookies`,
      lastModified: LEGAL_POLICIES.cookies.updatedAt,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/refund-policy`,
      lastModified: LEGAL_POLICIES['refund-policy'].updatedAt,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
  ];

  const manifest = readWorkManifest();
  const editorialBySlug = new Map(CASE_STUDIES.map((c) => [c.slug, c]));
  const caseEntries: MetadataRoute.Sitemap = manifest.clients.map((client) => {
    const editorial = editorialBySlug.get(client.slug);
    return {
      url: `${SITE_URL}/case-studies/${client.slug}`,
      lastModified: editorial?.updatedAt ?? client.capturedAt,
      changeFrequency: 'monthly',
      priority: client.featured ? 0.85 : 0.75,
    };
  });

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

