import Link from 'next/link';
import { Metadata } from 'next';
import { getChipHubs, getChipsIndexFaqs, type ChipIndexFaq } from '@/lib/content/chips';
import {
  chipsIndexDescription,
  chipsIndexH1,
  chipsIndexLead,
  chipsIndexTitle,
} from '@/lib/content/chip-reset';
import { ChipExpiryLinks } from '@/components/ChipExpiryLinks';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbList, chipHubPath, faqPage } from '@/lib/present';

// Hourly, so titles and answers move on after the Gameweek 19 chip lock.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const now = new Date();
  const chipsTitle = chipsIndexTitle(now);
  const chipsDescription = chipsIndexDescription(now);
  return {
    title: chipsTitle,
    description: chipsDescription,
    alternates: {
      canonical: '/chips',
    },
    openGraph: {
      title: chipsTitle,
      description: chipsDescription,
      url: '/chips',
    },
  };
}

function FaqAnswer({ faq }: { faq: ChipIndexFaq }) {
  const links = [...(faq.links ?? [])].sort((a, b) => b.label.length - a.label.length);
  if (links.length === 0) {
    return <p className="text-neutral-800 leading-relaxed">{faq.a}</p>;
  }

  const parts: Array<string | { href: string; label: string }> = [];
  let rest = faq.a;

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

export default function ChipsIndexPage() {
  const now = new Date();
  const faqs = getChipsIndexFaqs(now);
  const hubs = getChipHubs(now);
  const resetFaq = faqs.find((faq) => faq.q === 'When do FPL chips reset?');
  const otherFaqs = faqs.filter((faq) => faq.q !== 'When do FPL chips reset?');

  return (
    <div className="space-y-8">
      <JsonLd
        data={[
          breadcrumbList([
            { name: 'Home', path: '/' },
            { name: 'Chips', path: '/chips' },
          ]),
          faqPage(faqs),
        ]}
      />
      <header className="space-y-3">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          {chipsIndexH1(now)}
        </h1>
        <p className="text-neutral-800 leading-relaxed max-w-3xl">{chipsIndexLead(now)}</p>
      </header>
      <ChipExpiryLinks page="index" />
      {resetFaq ? (
        <section id="when-do-fpl-chips-reset" className="space-y-2 max-w-3xl">
          <h2 className="text-lg font-semibold">{resetFaq.q}</h2>
          <FaqAnswer faq={resetFaq} />
          <p className="text-sm">
            <Link href="/guides/when-to-play-fpl-chips" className="underline underline-offset-2">
              When to play them in 2026/27
            </Link>
          </p>
        </section>
      ) : null}
      <ul className="space-y-4">
        {hubs.map((chip) => (
          <li key={chip.id} className="border border-neutral-200 bg-white p-5 space-y-2">
            <h2 className="text-lg font-semibold">
              <Link href={chipHubPath(chip.slug)} className="underline underline-offset-2">
                {chip.name}
              </Link>
            </h2>
            <p className="text-neutral-800">{chip.oneLiner}</p>
            <p className="text-sm text-neutral-600">{chip.replay2025}</p>
          </li>
        ))}
      </ul>
      {otherFaqs.map((faq) => (
        <section key={faq.q} className="space-y-2 max-w-3xl">
          <h2 className="text-lg font-semibold">{faq.q}</h2>
          <FaqAnswer faq={faq} />
        </section>
      ))}
      <p className="text-sm">
        <Link href="/guides/when-to-play-fpl-chips" className="underline underline-offset-2">
          When to play chips
        </Link>
        {' · '}
        <Link href="/guides/gw34-blank-and-hits" className="underline underline-offset-2">
          Gameweek 34 hit
        </Link>
        {' · '}
        <Link href="/seasons/2026-27" className="underline underline-offset-2">
          2026/27 season
        </Link>
        {' · '}
        <Link href="/seasons/2025-26/download" className="underline underline-offset-2">
          2025/26 download
        </Link>
        {' · '}
        <Link href="/chips/calculator" className="underline underline-offset-2">
          Chip calculator
        </Link>
      </p>
    </div>
  );
}
