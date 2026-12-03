import Link from 'next/link';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getGuide, GUIDES, type GuidePage as Guide } from '@/lib/content/guides';
import { CHIP_EXPIRY_PLAN_PATH, CHIP_HALF_DEADLINE } from '@/lib/content/chip-rules';
import { DEADLINES_GUIDE_PATH } from '@/lib/content/deadlines-2026-27';
import { JsonLd } from '@/components/JsonLd';
import { absoluteUrl, breadcrumbList, faqPage } from '@/lib/present';

function WhenToPlayExpiryNote() {
  return (
    <p className="border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-800 leading-relaxed">
      The first set of chips expires at {CHIP_HALF_DEADLINE}. The{' '}
      <Link href={CHIP_EXPIRY_PLAN_PATH} className="underline underline-offset-2">
        Gameweek 16 to 19 plan for chips that expire
      </Link>{' '}
      covers those four weeks, and the{' '}
      <Link href={DEADLINES_GUIDE_PATH} className="underline underline-offset-2">
        full deadline list in GMT and UTC
      </Link>{' '}
      lists every gameweek.
    </p>
  );
}

function linkify(text: string, source: Array<{ href: string; label: string }> | undefined) {
  const links = [...(source ?? [])].sort((a, b) => b.label.length - a.label.length);
  if (links.length === 0) {
    return [text];
  }

  const parts: Array<string | { href: string; label: string }> = [];
  let rest = text;

  while (rest.length > 0) {
    let best: { index: number; link: (typeof links)[number] } | null = null;
    for (const link of links) {
      const index = rest.indexOf(link.label);
      if (index === -1) continue;
      if (
        !best ||
        index < best.index ||
        (index === best.index && link.label.length > best.link.label.length)
      ) {
        best = { index, link };
      }
    }
    if (!best) {
      parts.push(rest);
      break;
    }
    if (best.index > 0) parts.push(rest.slice(0, best.index));
    parts.push(best.link);
    const used = links.indexOf(best.link);
    if (used >= 0) links.splice(used, 1);
    rest = rest.slice(best.index + best.link.label.length);
  }

  return parts;
}

function LinkedParagraph({
  text,
  links,
}: {
  text: string;
  links?: Array<{ href: string; label: string }>;
}) {
  const parts = linkify(text, links);
  return (
    <p className="text-neutral-800 leading-relaxed">
      {parts.map((part, index) =>
        typeof part === 'string' ? (
          <span key={index}>{part}</span>
        ) : (
          <Link key={`${part.href}-${index}`} href={part.href} className="underline underline-offset-2">
            {part.label}
          </Link>
        )
      )}
    </p>
  );
}

function FaqAnswer({ faq }: { faq: Guide['faqs'][number] }) {
  return <LinkedParagraph text={faq.a} links={faq.links} />;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: 'Guide not found' };
  return {
    title: guide.title,
    description: guide.description,
    alternates: {
      canonical: `/guides/${slug}`,
    },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url: `/guides/${slug}`,
    },
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    url: absoluteUrl(`/guides/${guide.slug}`),
    author: { '@type': 'Organization', name: 'FPL Replay' },
  };

  return (
    <article className="space-y-8 max-w-3xl">
      <JsonLd
        data={[
          articleJsonLd,
          breadcrumbList([
            { name: 'Home', path: '/' },
            { name: 'Guides', path: '/guides' },
            { name: guide.title, path: `/guides/${guide.slug}` },
          ]),
          ...(guide.faqs && guide.faqs.length > 0 ? [faqPage(guide.faqs)] : []),
        ]}
      />
      <nav className="text-sm text-neutral-600">
        <Link href="/guides" className="underline underline-offset-2">
          Guides
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-neutral-900">{guide.title}</span>
      </nav>
      <header className="space-y-3">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{guide.title}</h1>
        <p className="text-neutral-800 leading-relaxed">{guide.answer}</p>
      </header>
      {guide.slug === 'when-to-play-fpl-chips' ? <WhenToPlayExpiryNote /> : null}
      {guide.sections.map((section) => (
        <section key={section.heading} className="space-y-2">
          <h2 className="text-lg font-semibold">{section.heading}</h2>
          {section.body.map((paragraph) => (
            <LinkedParagraph key={paragraph} text={paragraph} links={section.links} />
          ))}
          {section.table ? (
            <div className="overflow-x-auto border border-neutral-200 bg-white">
              <table className="w-full text-sm text-left">
                <caption className="caption-top px-3 py-2 text-left text-neutral-600">
                  {section.table.caption}
                </caption>
                <thead className="bg-neutral-100 text-neutral-600">
                  <tr>
                    {section.table.headers.map((header) => (
                      <th key={header} scope="col" className="py-2 px-3 font-medium">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-neutral-200">
                      {row.map((cell, index) => (
                        <td
                          key={`${row[0]}-${index}`}
                          className="py-2 px-3 text-neutral-800 align-top"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </section>
      ))}
      {guide.faqs
        .filter((faq) => !guide.sections.some((section) => section.heading === faq.q))
        .map((faq) => (
          <section key={faq.q} className="space-y-2">
            <h2 className="text-lg font-semibold">{faq.q}</h2>
            <FaqAnswer faq={faq} />
          </section>
        ))}
      <p className="text-sm flex flex-wrap gap-x-4 gap-y-2">
        {guide.related.map((item) => (
          <Link key={item.href} href={item.href} className="underline underline-offset-2">
            {item.label}
          </Link>
        ))}
      </p>
    </article>
  );
}
