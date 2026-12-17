import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { INSIGHT_STORIES, buildArticleJsonLd } from '@/content/insights';
import { CollinsArrow } from '@/components/CollinsArrow';
import { StoryArtwork } from '@/components/EditorialArtwork';
import { JsonLd } from '@/components/JsonLd';
import { ShareArticleActions } from '@/components/ShareArticleActions';
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
  formatMetaDescription,
} from '@/lib/site';

export function generateStaticParams() {
  return INSIGHT_STORIES.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = INSIGHT_STORIES.find((s) => s.slug === slug);
  if (!story) {
    return buildPageMetadata({
      title: 'Note Not Found | The Tangison Studio',
      description: 'Requested studio insight note was not found on The Tangison Studio.',
      path: `/insights/${slug}`,
      noindex: true,
    });
  }
  const seoTitle =
    story.title.length > 42 ? story.title : `${story.title} | The Tangison Studio`;
  const description = formatMetaDescription(story.excerpt, story.subtitle);

  return buildPageMetadata({
    title: seoTitle,
    description,
    path: `/insights/${story.slug}`,
    type: 'article',
    imageUrl: story.imageUrl,
    imageWidth: story.imageWidth,
    imageHeight: story.imageHeight,
    imageAlt: `${story.title} — ${story.kicker} from ${story.location}`,
    publishedTime: story.publishedIso,
    modifiedTime: story.updatedAt,
    authors: [story.author],
    section: story.kicker,
    tags: [story.kicker, story.location, 'The Tangison Studio'],
  });
}

const SECTION_LABELS = ['Context from Windhoek', 'Implementation details', 'Practical takeaway'];

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = INSIGHT_STORIES.find((s) => s.slug === slug);
  if (!story) {
    notFound();
  }

  const relatedStories = INSIGHT_STORIES.filter((item) => item.slug !== story.slug).slice(0, 2);

  const pageDescription = formatMetaDescription(story.excerpt, story.subtitle);

  return (
    <article className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: `/insights/${story.slug}`,
            name: `${story.title} | The Tangison Studio`,
            description: pageDescription,
            imagePath: story.imageUrl,
            imageWidth: story.imageWidth,
            imageHeight: story.imageHeight,
            includeBreadcrumb: true,
            mainEntity: { '@id': `${SITE_URL}/insights/${story.slug}#article` },
            dateModified: story.updatedAt,
          }),
          buildArticleJsonLd(story),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Insights', path: '/insights' },
            { name: story.title, path: `/insights/${story.slug}` },
          ]),
        ])}
      />

      <div className="max-w-[960px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5e5855] flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-[#140700] underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/insights" className="hover:text-[#140700] underline underline-offset-4">
            Insights
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#140700] font-medium truncate max-w-[260px]">
            {story.title}
          </span>
        </nav>

        <Link
          href="/insights"
          className="group inline-flex items-center gap-2 text-xs font-medium text-[#5e5855] hover:text-[#140700] transition-colors mb-8 sm:mb-10 py-2"
        >
          <CollinsArrow direction="left" className="w-3.5 h-3.5" />
          <span>All insights</span>
        </Link>

        <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.06] tracking-[-0.03em] font-medium">
          {story.title}
        </h1>
        <p className="text-sm text-[#5e5855] mt-3 tabular-nums">
          {story.kicker} · <time dateTime={story.publishedIso}>{story.dateLabel}</time> · {story.readTime} · {story.author}
        </p>
        <p className="text-base sm:text-lg md:text-xl text-[#5e5855] mt-4 sm:mt-5 max-w-2xl leading-relaxed">
          {story.subtitle}
        </p>

        <div className="mt-6">
          <ShareArticleActions slug={story.slug} title={story.title} />
        </div>

        <div className="mt-8 sm:mt-10 aspect-[16/10] sm:h-[380px] md:h-[480px] sm:aspect-auto rounded-[14px] sm:rounded-[16px] overflow-hidden bg-[#d0d0c8]">
          <StoryArtwork story={story} sizes="(max-width: 960px) 100vw, 960px" priority />
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
          <div className="md:col-span-8 space-y-8">
            <nav
              aria-label="Table of contents"
              className="p-5 rounded-2xl bg-white border border-[#e3e3dc]"
            >
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#5e5855] mb-3">
                Table of contents
              </p>
              <ol className="space-y-1.5 text-sm">
                {story.essay.map((_, idx) => (
                  <li key={idx}>
                    <a
                      href={`#section-${idx + 1}`}
                      className="text-[#0f766e] hover:text-[#115e59] underline underline-offset-4 font-medium"
                    >
                      0{idx + 1}. {story.sectionTitles?.[idx] ?? SECTION_LABELS[idx] ?? `Section ${idx + 1}`}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {story.essay.map((paragraph, idx) => (
              <section key={idx} id={`section-${idx + 1}`} className="scroll-mt-24 space-y-2.5">
                <h2 className="font-editorial text-xl sm:text-2xl font-medium text-[#140700]">
                  {story.sectionTitles?.[idx] ?? SECTION_LABELS[idx] ?? `Section ${idx + 1}`}
                </h2>
                <p className="text-base leading-[1.75] text-[#140700]/90">{paragraph}</p>
              </section>
            ))}

            <div className="p-6 rounded-2xl bg-white border border-[#e3e3dc] space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
                About the authors
              </p>
              <p className="font-editorial text-lg font-medium text-[#140700]">{story.author}</p>
              <p className="text-sm text-[#5e5855] leading-relaxed">
                Written by our Windhoek West design and software engineering team alongside applied researchers at Oryx Institute.{' '}
                <Link href="/about" className="underline text-[#0f766e] font-medium">
                  Meet the studio leads
                </Link>
                .
              </p>
            </div>
          </div>

          <aside className="md:col-span-4 border-t border-[#d0d0c8] pt-6 md:pt-0 md:border-t-0 md:border-l md:border-[#d0d0c8] md:pl-8 space-y-6">
            <div>
              <h2 className="text-xs uppercase tracking-[0.12em] text-[#5e5855] mb-4">
                Note details
              </h2>
              <ul className="space-y-2.5 text-sm text-[#140700]/85">
                {story.credits.map((credit) => (
                  <li key={credit}>{credit}</li>
                ))}
                <li>Location: {story.location}</li>
                <li>Updated: {story.updatedAt}</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#e3e3dc] space-y-3">
              <p className="text-xs uppercase tracking-[0.12em] text-[#0f766e]">Need help scoping?</p>
              <p className="text-sm text-[#5e5855] leading-relaxed">
                Share your domain or brief with our Windhoek desk for written feedback within two working days.
              </p>
              <Link
                href="/contact"
                className="collins-btn inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-full bg-[#0f766e] text-white text-xs font-medium hover:bg-[#115e59]"
              >
                <span>Start a project brief</span>
                <CollinsArrow direction="right" className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>

        <section aria-labelledby="related-notes-heading" className="mt-16 pt-10 border-t border-[#d0d0c8]">
          <h2 id="related-notes-heading" className="font-editorial text-2xl sm:text-3xl font-medium">
            Related notes
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedStories.map((rel) => (
              <Link
                key={rel.slug}
                href={`/insights/${rel.slug}`}
                className="group p-5 rounded-2xl bg-white border border-[#e3e3dc] hover:border-[#140700] transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="text-xs text-[#0f766e] font-medium">
                    {rel.kicker} · {rel.readTime}
                  </p>
                  <h3 className="font-editorial text-xl font-medium text-[#140700] mt-1.5 group-hover:text-[#0f766e] transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-[#5e5855] mt-2 line-clamp-2">{rel.excerpt}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#140700]">
                  <span>Read note</span>
                  <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
