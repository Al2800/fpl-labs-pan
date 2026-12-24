import type { MetadataRoute } from 'next';
import { getSeasonGameweeks } from '@/lib/data';
import { CHIP_HUBS } from '@/lib/present';
import { getSiteUrl } from '@/lib/site';
import { GUIDES } from '@/lib/content/guides';
import { DEADLINES_CHECKED_ON, DEADLINES_GUIDE_PATH } from '@/lib/content/deadlines-2026-27';
import { CHIP_CALCULATOR_PATH } from '@/lib/chip-calculator';
import { LIVE_DOWNLOAD_PATH, REPLAY_DOWNLOAD_PATH } from '@/lib/replay-2025';

const CONTENT_UPDATED = new Date('2026-10-06T00:00:00.000Z');
const SEASON_2026_UPDATED = new Date('2026-11-18T00:00:00.000Z');
const LIVE_BACKFILL_UPDATED = new Date('2026-12-02T00:00:00.000Z');
const INTERNAL_LINKS_UPDATED = new Date('2026-11-26T00:00:00.000Z');
const FESTIVE_CHIPS_UPDATED = new Date('2026-12-08T00:00:00.000Z');
const WILDCARD_UPDATED = new Date('2026-12-14T00:00:00.000Z');
const TRIPLE_CAPTAIN_UPDATED = new Date('2026-12-21T00:00:00.000Z');
const BENCH_BOOST_UPDATED = new Date('2026-12-24T00:00:00.000Z');
const WHEN_TO_PLAY_UPDATED = new Date('2026-12-09T00:00:00.000Z');
const DEADLINES_UPDATED = new Date(DEADLINES_CHECKED_ON);
const GUIDE_UPDATED = new Date('2026-09-09T00:00:00.000Z');
const SEASON_REVIEW_UPDATED = new Date('2026-09-24T00:00:00.000Z');

const UNCHANGED_GUIDE_DATES: Record<string, Date> = {
  '2025-26-season-review': SEASON_REVIEW_UPDATED,
  'reconstructive-replay': GUIDE_UPDATED,
  'how-freeze-and-hash-work': GUIDE_UPDATED,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const replayWeeks = getSeasonGameweeks('2025-26');
  const liveWeeks = getSeasonGameweeks('2026-27');

  const routes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: LIVE_BACKFILL_UPDATED, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/seasons`, lastModified: LIVE_BACKFILL_UPDATED, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/seasons/2026-27`, lastModified: LIVE_BACKFILL_UPDATED, changeFrequency: 'weekly', priority: 0.95 },
    {
      url: `${baseUrl}${LIVE_DOWNLOAD_PATH}`,
      lastModified: LIVE_BACKFILL_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    { url: `${baseUrl}/seasons/2025-26`, lastModified: CONTENT_UPDATED, changeFrequency: 'yearly', priority: 0.9 },
    {
      url: `${baseUrl}${REPLAY_DOWNLOAD_PATH}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    { url: `${baseUrl}/decisions`, lastModified: CONTENT_UPDATED, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${baseUrl}/chips`, lastModified: FESTIVE_CHIPS_UPDATED, changeFrequency: 'weekly', priority: 0.85 },
    {
      url: `${baseUrl}${CHIP_CALCULATOR_PATH}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: INTERNAL_LINKS_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    { url: `${baseUrl}/glossary`, lastModified: LIVE_BACKFILL_UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/sims`, lastModified: CONTENT_UPDATED, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${baseUrl}/methods`, lastModified: LIVE_BACKFILL_UPDATED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/about`, lastModified: SEASON_2026_UPDATED, changeFrequency: 'monthly', priority: 0.5 },
  ];

  for (const hub of CHIP_HUBS) {
    routes.push({
      url: `${baseUrl}/chips/${hub.slug}`,
      lastModified:
        hub.slug === 'triple-captain'
          ? TRIPLE_CAPTAIN_UPDATED
          : hub.slug === 'bench-boost'
            ? BENCH_BOOST_UPDATED
            : hub.slug === 'free-hit'
              ? FESTIVE_CHIPS_UPDATED
              : hub.slug === 'wildcard'
                ? WILDCARD_UPDATED
                : INTERNAL_LINKS_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  for (const guide of GUIDES) {
    routes.push({
      url: `${baseUrl}/guides/${guide.slug}`,
      lastModified:
        guide.slug === 'when-to-play-fpl-chips'
          ? WHEN_TO_PLAY_UPDATED
          : guide.slug === 'use-fpl-chips-before-they-expire'
            ? new Date('2026-12-13T00:00:00.000Z')
            : guide.slug === 'reconstructive-replay' || guide.slug === 'how-freeze-and-hash-work'
              ? LIVE_BACKFILL_UPDATED
              : (UNCHANGED_GUIDE_DATES[guide.slug] ?? CONTENT_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  routes.push({
    url: `${baseUrl}${DEADLINES_GUIDE_PATH}`,
    lastModified: DEADLINES_UPDATED,
    changeFrequency: 'weekly',
    priority: 0.7,
  });

  for (const gw of liveWeeks) {
    routes.push({
      url: `${baseUrl}/seasons/${gw.season}/gw/${gw.gw}`,
      lastModified: gw.gw >= 12 ? LIVE_BACKFILL_UPDATED : SEASON_2026_UPDATED,
      changeFrequency: gw.status === 'completed' ? 'yearly' : 'weekly',
      priority: 0.9,
    });
  }

  for (const gw of replayWeeks) {
    routes.push({
      url: `${baseUrl}/seasons/${gw.season}/gw/${gw.gw}`,
      lastModified: new Date(gw.provenance.frozenAt),
      changeFrequency: 'yearly',
      priority: 0.8,
    });
  }

  return routes;
}
