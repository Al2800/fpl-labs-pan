import {
  CHIP_HALF_DEADLINE,
  CHIP_RESET_ANSWER_AFTER,
  CHIP_RESET_CLOCK,
  firstChipSetHasExpired,
} from './chip-rules.ts';

export const CHIPS_INDEX_TITLE_BEFORE = 'FPL Chips: Eight in 2026/27, Reset 1 Jan at GW19';
export const CHIPS_INDEX_DESCRIPTION_BEFORE =
  'Eight FPL chips in 2026/27: Triple Captain, Bench Boost, Free Hit and Wildcard. They reset at 18:30 GMT (18:30 UTC) on 1 January 2027. Use the first set before then.';

export const CHIPS_INDEX_TITLE_AFTER = 'FPL Chips: First Set Expired, Second Set from GW20';
export const CHIPS_INDEX_DESCRIPTION_AFTER =
  'The first FPL chip set expired at 18:30 GMT (18:30 UTC) on 1 January 2027. The second Triple Captain, Bench Boost, Free Hit and Wildcard are available from Gameweek 20 and must be used by Gameweek 38.';

export const CHIPS_INDEX_H1_BEFORE = 'What are FPL chips, and when do they reset?';
export const CHIPS_INDEX_H1_AFTER = 'What are FPL chips, and when did they reset?';

export function chipsIndexTitle(now: Date): string {
  return firstChipSetHasExpired(now) ? CHIPS_INDEX_TITLE_AFTER : CHIPS_INDEX_TITLE_BEFORE;
}

export function chipsIndexDescription(now: Date): string {
  return firstChipSetHasExpired(now) ? CHIPS_INDEX_DESCRIPTION_AFTER : CHIPS_INDEX_DESCRIPTION_BEFORE;
}

export function chipsIndexH1(now: Date): string {
  return firstChipSetHasExpired(now) ? CHIPS_INDEX_H1_AFTER : CHIPS_INDEX_H1_BEFORE;
}

export function chipsIndexLead(now: Date): string {
  if (!firstChipSetHasExpired(now)) {
    return (
      'The FPL chips are Triple Captain, Bench Boost, Free Hit and Wildcard. You get two of each in 2026/27, ' +
      'eight in total, and only one chip in a gameweek. They reset at ' +
      CHIP_RESET_CLOCK +
      ', the Gameweek 19 deadline. Gameweek 16 was the last chance to start using all four. Each deadline left through Gameweek 19 ' +
      'is a chance to use one eligible chip. A blank or double can help, ' +
      'but do not let a chip expire waiting for a fixture change. ' +
      'In the 2025/26 replay, all four were left unused, including Gameweek 34, when the optimiser took an 8-point ' +
      'hit in a blank and did not play Free Hit or Wildcard.'
    );
  }
  return (
    'The FPL chips are Triple Captain, Bench Boost, Free Hit and Wildcard. You get two of each in 2026/27, ' +
    'eight in total, and only one chip in a gameweek. The first set expired at ' +
    CHIP_RESET_CLOCK +
    ', the Gameweek 19 deadline. Unused first-half chips did not carry over. The second set is available from Gameweek 20 and must be used by Gameweek 38, the end of the season. ' +
    'A blank or double can help, but do not let a chip expire waiting for a fixture change. ' +
    'In the 2025/26 replay, all four were left unused, including Gameweek 34, when the optimiser took an 8-point ' +
    'hit in a blank and did not play Free Hit or Wildcard.'
  );
}

export interface ChipIndexFaqCopy {
  q: string;
  a: string;
  links?: Array<{ href: string; label: string }>;
}

const CHIP_LINKS = [
  { href: '/chips/wildcard', label: 'Wildcard' },
  { href: '/chips/free-hit', label: 'Free Hit' },
  { href: '/chips/bench-boost', label: 'Bench Boost' },
  { href: '/chips/triple-captain', label: 'Triple Captain' },
];

export function chipsIndexFaqsAfter(): ChipIndexFaqCopy[] {
  return [
    {
      q: 'What are the FPL chips?',
      a: 'The FPL chips are Triple Captain, Bench Boost, Free Hit and Wildcard. You get two of each in 2026/27, eight in total. Only one chip can be played in a gameweek.',
      links: [
        { href: '/chips/triple-captain', label: 'Triple Captain' },
        { href: '/chips/bench-boost', label: 'Bench Boost' },
        { href: '/chips/free-hit', label: 'Free Hit' },
        { href: '/chips/wildcard', label: 'Wildcard' },
      ],
    },
    {
      q: 'When do FPL chips reset?',
      a: CHIP_RESET_ANSWER_AFTER,
      links: [
        { href: '/chips/free-hit', label: 'Free Hit' },
        { href: '/chips/wildcard', label: 'Wildcard' },
        { href: '/chips/bench-boost', label: 'Bench Boost' },
        { href: '/chips/triple-captain', label: 'Triple Captain' },
      ],
    },
    {
      q: 'Do FPL chips reset in January?',
      a:
        'Yes. The first set expired at ' +
        CHIP_RESET_CLOCK +
        ', the Gameweek 19 deadline. Unused first-half chips did not carry over. The second set is available from Gameweek 20 and must be used by Gameweek 38.',
      links: CHIP_LINKS,
    },
    {
      q: 'How many FPL chips do you get?',
      a:
        'You get eight FPL chips in 2026/27: two Triple Captains, two Bench Boosts, two Free Hits and two Wildcards. Any first chip still unused at ' +
        CHIP_RESET_CLOCK +
        ', the Gameweek 19 deadline, has expired. The second of each is available from Gameweek 20 to Gameweek 38.',
      links: [
        { href: '/chips/triple-captain', label: 'Triple Captains' },
        { href: '/chips/bench-boost', label: 'Bench Boosts' },
        { href: '/chips/free-hit', label: 'Free Hits' },
        { href: '/chips/wildcard', label: 'Wildcards' },
      ],
    },
    {
      q: 'When do chips reset in FPL?',
      a:
        'The first set expired at ' +
        CHIP_RESET_CLOCK +
        ', when the Gameweek 19 deadline passed. The second Wildcard, Free Hit, Bench Boost and Triple Captain are available from Gameweek 20 and must be used by Gameweek 38.',
      links: CHIP_LINKS,
    },
  ];
}

export function chipHubExpiryLead(chipName: string, now: Date): string {
  if (!firstChipSetHasExpired(now)) {
    return `The first ${chipName} is lost if you have not used it by ${CHIP_RESET_CLOCK}.`;
  }
  return `The first ${chipName} expired at ${CHIP_RESET_CLOCK} if it was still unused. The second is available from Gameweek 20 and must be used by Gameweek 38.`;
}

export interface ChipHubResetFields {
  id: string;
  slug: string;
  name: string;
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  oneLiner: string;
  countAnswer?: string;
  howItWorks: string;
  whenToPlay: string[];
  faqs: Array<{ q: string; a: string }>;
}

const AFTER_HUBS: Record<
  string,
  Partial<ChipHubResetFields> & { faqs?: Array<{ q: string; a: string }> }
> = {
  tc: {
    metaTitle: 'How Many Triple Captains in FPL? You Get Two, Second from GW20',
    metaDescription:
      'You get two Triple Captains in FPL 2026/27. Your captain’s points are tripled. The first expired at 18:30 GMT (18:30 UTC) on 1 January 2027. The second is available from Gameweek 20.',
    oneLiner:
      'You get two Triple Captains in FPL, one in each half of 2026/27. For that gameweek your captain’s points are tripled. The first expired at ' +
      CHIP_RESET_CLOCK +
      ' if it was still unused. It did not carry over. The second is available from Gameweek 20 and must be used by Gameweek 38. A double helps if your captain plays both matches. If none is scheduled, pick a strong single fixture.',
    howItWorks:
      'The selected captain scores three times their official FPL points instead of two. You get two Triple Captains, one for each half of the season. The first expired at ' +
      CHIP_HALF_DEADLINE +
      ' if it was still unused. It did not carry over. The second is available from Gameweek 20 and must be used by Gameweek 38. You can cancel Triple Captain before the deadline. If your captain plays even one minute, the chip is spent. The vice-captain only inherits the triple if your captain records zero minutes across the gameweek.',
    faqs: [
      {
        q: 'How many Triple Captains do you get in FPL?',
        a:
          'You get two Triple Captains in FPL, one in each half of 2026/27. The first expired at ' +
          CHIP_HALF_DEADLINE +
          ' if it was still unused. The second is available from Gameweek 20 and must be used by Gameweek 38.',
      },
      {
        q: 'How many Triple Captains are there in FPL?',
        a: 'There are two Triple Captains in 2026/27. One is for the first half and one is for the second. An unused first chip does not carry over.',
      },
      {
        q: 'What is Triple Captain in FPL?',
        a: 'Triple Captain is the chip that triples your captain’s points for one gameweek. You get two in 2026/27. If your captain plays any minutes, the chip is spent.',
      },
      {
        q: 'How does Triple Captain work in FPL?',
        a: 'Triple Captain scores your captain three times their official points for that gameweek. You can cancel it before the deadline. If your captain plays no minutes, the vice-captain becomes captain, and the triple moves with that change if the vice plays.',
      },
      {
        q: 'Do you get two Triple Captains in FPL?',
        a:
          'Yes, you get two Triple Captains in 2026/27. The first expired at ' +
          CHIP_RESET_CLOCK +
          '. The second is available from Gameweek 20 to Gameweek 38. Only one chip can be played in a gameweek.',
      },
      {
        q: 'Do you get another Triple Captain after Christmas?',
        a:
          'Yes. The first Triple Captain expired at the Gameweek 19 deadline, ' +
          CHIP_RESET_CLOCK +
          '. The second is available from Gameweek 20 and must be used by Gameweek 38. Unused first-half chips did not carry over.',
      },
    ],
  },
  fh: {
    metaTitle: 'What Is a Free Hit in FPL? You Get Two, Second from GW20',
    metaDescription:
      'A free hit in FPL (freehit) is a one-week squad. You get two in 2026/27. The first expired at 18:30 GMT (18:30 UTC) on 1 January 2027. The second is available from Gameweek 20.',
    oneLiner:
      'A free hit in FPL, also written freehit, is a squad for one gameweek, and you get two in 2026/27. You can make as many transfers as you like that week, with no points hit, and your previous 15 come back afterwards. The first expired at ' +
      CHIP_RESET_CLOCK +
      ' if it was still unused. The second is available from Gameweek 20 and must be used by Gameweek 38. If there is no blank, look for a week when a temporary squad would clearly improve on yours. You cannot play it in your opening Gameweek or in consecutive gameweeks. If you want the new squad to stay, that is a Wildcard.',
    howItWorks:
      'Free Hit lets you make unlimited transfers for a single gameweek with no points hit. At the next deadline your squad goes back to how it was at the start of that gameweek. You get two Free Hits. The first expired at ' +
      CHIP_HALF_DEADLINE +
      ' if it was still unused. The second is available from Gameweek 20 and must be used by Gameweek 38. Free Hit cannot be played in consecutive gameweeks, so a Free Hit in Gameweek 19 blocks Gameweek 20. You confirm it with your transfers, and you cannot cancel it once it is confirmed. Saved free transfers are kept for the following gameweek.',
    faqs: [
      {
        q: 'What is a free hit in FPL?',
        a: 'A free hit in FPL is a squad you use for one gameweek. You make unlimited transfers, with no points hit, and your previous 15 come back at the next deadline. It is also written freehit. You get two in 2026/27.',
      },
      {
        q: 'What does a free hit do in FPL?',
        a: 'A free hit lets you change as many players as you like for one gameweek, then puts your old squad back. Those transfers are free. You get two in 2026/27, and you cannot play them in consecutive gameweeks.',
      },
      {
        q: 'What is the free hit meaning in FPL?',
        a: 'Free hit means a temporary squad. The players you bring in do not stay past that gameweek. If you want the new squad to stay, that is a Wildcard. You get two free hits in 2026/27.',
      },
      {
        q: 'How many free hits do you get in FPL?',
        a:
          'You get two free hits in FPL 2026/27, one in each half of the season. The first expired at ' +
          CHIP_HALF_DEADLINE +
          ' if it was still unused. The second is available from Gameweek 20 and must be used by Gameweek 38. You cannot play Free Hit in your opening Gameweek. A Free Hit in Gameweek 19 blocks Gameweek 20.',
      },
      {
        q: 'What is freehit?',
        a: 'Freehit is the Free Hit chip written as one word. It is a squad for one gameweek in FPL, and you get two in 2026/27.',
      },
    ],
  },
  bb: {
    metaTitle: 'How Many Bench Boosts in FPL? You Get Two, Second from GW20',
    metaDescription:
      'You get two Bench Boosts in 2026/27. It adds your four substitutes’ points. The first expired at 18:30 GMT (18:30 UTC) on 1 January 2027. The second is available from Gameweek 20.',
    countAnswer:
      'You get two Bench Boosts in FPL 2026/27. The first expired at the Gameweek 19 deadline, ' +
      CHIP_RESET_CLOCK +
      ', if it was still unused. The second is available from Gameweek 20 to Gameweek 38. An unused first Bench Boost does not carry over.',
    oneLiner:
      'You get two Bench Boosts in FPL, one in each half of 2026/27. Bench Boost adds the points from your four substitutes for one gameweek. The first expired at ' +
      CHIP_RESET_CLOCK +
      ' if it was still unused. It did not carry over. The second is available from Gameweek 20 and must be used by Gameweek 38.',
    howItWorks:
      'When you activate Bench Boost, the points scored by all 15 squad members count towards your gameweek total. Points from your substitute goalkeeper and three outfield bench players are added to your score. You get two Bench Boosts, one per half. The first expired at ' +
      CHIP_HALF_DEADLINE +
      ' if it was still unused. It does not carry over. The second is available from Gameweek 20 and must be used by Gameweek 38. You can cancel it before the deadline. Because every player on your bench is already active, automatic substitutions do not apply if a starter fails to play.',
    faqs: [
      {
        q: 'How many Bench Boosts do you get in FPL?',
        a:
          'You get two Bench Boosts in FPL 2026/27. The first expired at the Gameweek 19 deadline, ' +
          CHIP_RESET_CLOCK +
          ', if it was still unused. The second runs from Gameweek 20 to Gameweek 38. An unused first Bench Boost does not carry over.',
      },
      {
        q: 'Do you get a second Bench Boost?',
        a:
          'Yes. The first Bench Boost expired at the Gameweek 19 deadline, ' +
          CHIP_RESET_CLOCK +
          ', if it was still unused. The second is available from Gameweek 20 to Gameweek 38.',
      },
      {
        q: 'When does the Bench Boost reset?',
        a:
          'The first Bench Boost expired at ' +
          CHIP_RESET_CLOCK +
          ', the Gameweek 19 deadline. It did not carry over. The second Bench Boost is available from Gameweek 20 to Gameweek 38.',
      },
      {
        q: 'What is Bench Boost in FPL?',
        a: 'Bench Boost is the chip that adds your four substitutes’ points to your score for one gameweek. You get two in 2026/27, one in each half. Your starting eleven still score as usual.',
      },
      {
        q: 'What does Bench Boost do?',
        a: 'Bench Boost counts your bench for one gameweek, as well as the starting eleven. You get two in 2026/27. A substitute who does not play scores zero, and automatic substitutions do not step in.',
      },
      {
        q: 'Do you get two Bench Boosts in FPL?',
        a:
          'Yes, you get two Bench Boosts in 2026/27. The first expired at ' +
          CHIP_RESET_CLOCK +
          '. The second is available from Gameweek 20 to Gameweek 38. The first does not carry over.',
      },
      {
        q: 'How does Bench Boost work in FPL?',
        a: 'Bench Boost adds the points from your substitute goalkeeper and your three outfield bench players. You can cancel it before the deadline. You can play it in a single gameweek. A double gives those bench players two matches.',
      },
    ],
  },
  wc: {
    metaTitle: 'How Many Wildcards in FPL? You Get Two, Second from GW20',
    metaDescription:
      'You get two Wildcards in 2026/27. A Wildcard means unlimited free transfers. The new squad stays. The first expired at 18:30 GMT (18:30 UTC) on 1 January 2027. The second is available from Gameweek 20.',
    countAnswer:
      'You get two Wildcards in FPL 2026/27. The first expired at the Gameweek 19 deadline, ' +
      CHIP_RESET_CLOCK +
      ', if it was still unused. The second is available from Gameweek 20 to Gameweek 38. They do not carry over.',
    oneLiner:
      'Wildcard in FPL means unlimited free transfers for one gameweek, the new squad stays, and you get two in 2026/27. The first expired at ' +
      CHIP_RESET_CLOCK +
      ' if it was still unused. The second is available from Gameweek 20 and must be used by Gameweek 38. You cannot play it in your opening Gameweek. If everyone is still starting, wait.',
    howItWorks:
      'Wildcard gives you unlimited free transfers for one gameweek, and the new squad stays. You get two. The first expired at ' +
      CHIP_HALF_DEADLINE +
      ' if it was still unused. You cannot play it in your opening Gameweek. The second is available from Gameweek 20 to Gameweek 38, the end of the season. They do not carry over. You play it when you confirm transfers, and you cannot cancel it once it is played. Hits already taken earlier that gameweek are wiped, because transfers already made become free. Saved free transfers are kept. If a player you sell has risen in price, you still keep only half the profit, rounded down to £0.1m.',
    faqs: [
      {
        q: 'How many Wildcards do you get in FPL?',
        a:
          'You get two Wildcards in FPL 2026/27. The first expired at the Gameweek 19 deadline, ' +
          CHIP_RESET_CLOCK +
          ', if it was still unused. The second runs from Gameweek 20 to Gameweek 38. They do not carry over.',
      },
      {
        q: 'When does the FPL Wildcard reset?',
        a:
          'The first FPL Wildcard expired at ' +
          CHIP_RESET_CLOCK +
          ', the Gameweek 19 deadline. It did not carry over. The second Wildcard is available from Gameweek 20 to Gameweek 38.',
      },
      {
        q: 'What does wildcard mean in FPL?',
        a: 'Wildcard in FPL means unlimited free transfers for one gameweek, and the new squad stays. You get two in 2026/27, one in each half.',
      },
      {
        q: 'What is the wildcard FPL meaning?',
        a: 'The wildcard in FPL means you can rebuild for free and keep the new squad. Every transfer that gameweek is free, including transfers you have already made, so a hit from earlier in the week is wiped. You get two in 2026/27.',
      },
      {
        q: 'What is a wildcard in FPL?',
        a: 'A wildcard in FPL is the chip that makes every transfer that gameweek free, and the new 15 stays. You get two in 2026/27. You cannot play Wildcard in your opening Gameweek, and you cannot cancel it once you have confirmed it.',
      },
      {
        q: 'What does a wildcard do in FPL?',
        a: 'A wildcard takes the points cost off your transfers for that gameweek and keeps the squad you build. Saved free transfers stay for the next gameweek. If you had two saved, you still have two.',
      },
    ],
  },
};

const BENCH_BOOST_INDEX_ONELINER_AFTER =
  'You get two Bench Boosts in FPL, one in each half of 2026/27. Bench Boost adds the points from your four substitutes for one gameweek. The first expired at ' +
  CHIP_RESET_CLOCK +
  ' if it was still unused. It did not carry over. The second is available from Gameweek 20 and must be used by Gameweek 38.';

export function applyChipHubAfterReset<T extends ChipHubResetFields>(
  hub: T,
  now: Date,
  options?: { indexCard?: boolean }
): T {
  if (!firstChipSetHasExpired(now)) return hub;
  if (hub.id === 'bb' && options?.indexCard) {
    return { ...hub, oneLiner: BENCH_BOOST_INDEX_ONELINER_AFTER };
  }
  const after = AFTER_HUBS[hub.id];
  if (!after) return hub;
  return { ...hub, ...after, faqs: after.faqs ?? hub.faqs };
}

export const FIRST_BENCH_BOOST_AFTER = {
  heading: 'First Bench Boost after the Gameweek 19 deadline',
  intro:
    'The first Bench Boost expired at ' +
    CHIP_RESET_CLOCK +
    ', the Gameweek 19 deadline, if it was still unused. A chip already activated for Gameweek 19 still scores in that round. The second Bench Boost is available from Gameweek 20 and must be used by Gameweek 38.',
  listLead: 'These were the last three first-half deadlines, in GMT and UTC.',
  oneChip:
    'You can play only one chip in a gameweek. After the Gameweek 19 deadline, unused first-half chips are gone. The second set is available from Gameweek 20.',
  weigh:
    'On 24 December 2026, Gameweek 17, Gameweek 18 and Gameweek 19 each had 10 matches. All 20 clubs played once in each of those gameweeks. No blank or double was scheduled. The second Bench Boost still needs four substitutes who are likely to play, unless a later double is scheduled.',
  expiry:
    'The first Bench Boost expired at ' +
    CHIP_RESET_CLOCK +
    ', the Gameweek 19 deadline. The second Bench Boost is available from Gameweek 20 to Gameweek 38.',
} as const;

export const FIRST_TRIPLE_CAPTAIN_AFTER = {
  heading: 'First Triple Captain after the Gameweek 19 deadline',
  intro:
    'The first Triple Captain expired at ' +
    CHIP_RESET_CLOCK +
    ', the Gameweek 19 deadline, if it was still unused. A chip already activated for Gameweek 19 still scores in that round. The second Triple Captain is available from Gameweek 20 and must be used by Gameweek 38.',
  listLead: 'These were the last two first-half deadlines, in GMT and UTC.',
  oneChip:
    'You can play only one chip in a gameweek. After the Gameweek 19 deadline, unused first-half chips are gone. The second set is available from Gameweek 20.',
  weigh:
    'On 21 December 2026, Gameweek 18 and Gameweek 19 each had 10 matches. All 20 clubs played once in each of those gameweeks. No blank or double was scheduled. The second Triple Captain still triples one match unless a later double is scheduled.',
  expiry:
    'The first Triple Captain expired at ' +
    CHIP_RESET_CLOCK +
    ', the Gameweek 19 deadline. The second Triple Captain is available from Gameweek 20 to Gameweek 38.',
} as const;

export const FIRST_WILDCARD_AFTER = {
  heading: 'First Wildcard after the Gameweek 19 deadline',
  intro:
    'The first Wildcard expired at ' +
    CHIP_RESET_CLOCK +
    ', the Gameweek 19 deadline, if it was still unused. It did not carry over. The second Wildcard is available from Gameweek 20 and must be used by Gameweek 38.',
  listLead: 'These were the last four first-half deadlines, in GMT and UTC.',
  oneChip:
    'You can play only one chip in a gameweek. After the Gameweek 19 deadline, unused first-half chips are gone. The second set is available from Gameweek 20.',
  expiry:
    'The first Wildcard expired at ' +
    CHIP_RESET_CLOCK +
    ', the Gameweek 19 deadline. It did not carry over. The second Wildcard runs from Gameweek 20 to Gameweek 38.',
  fixtures:
    'On 14 December 2026, Gameweeks 16 to 19 each had 10 matches. All 20 clubs played once in each of those gameweeks. No blank or double was scheduled.',
} as const;

export function whenToPlayExpiryNote(now: Date): { strong: string; body: string; linkLabel: string } {
  if (!firstChipSetHasExpired(now)) {
    return {
      strong: 'First-half chips:',
      body: ' No blank or double is scheduled before the Gameweek 19 deadline (fixtures checked 9 December 2026). Pick a strong single gameweek rather than waiting. If you still have all four chips, start by Gameweek 16. ',
      linkLabel: 'See the four-week chip plan',
    };
  }
  return {
    strong: 'Chip reset:',
    body:
      ' The first set expired at the Gameweek 19 deadline, ' +
      CHIP_RESET_CLOCK +
      '. The second set is available from Gameweek 20 and must be used by Gameweek 38, the end of the season. ',
    linkLabel: 'See the Gameweek 16 to 19 chip plan',
  };
}

export const WHEN_TO_PLAY_RESET_ANSWER_AFTER =
  'The first set of FPL chips expired at ' +
  CHIP_HALF_DEADLINE +
  '. Unused chips did not carry over. The second set is available from Gameweek 20 and must be used by Gameweek 38, the end of the season. You can play only one chip per gameweek.';

export interface GuideResetFields {
  slug: string;
  title: string;
  description: string;
  answer: string;
  sections: Array<{
    heading: string;
    body: string[];
    table?: { caption: string; headers: string[]; rows: string[][] };
    links?: Array<{ href: string; label: string }>;
  }>;
  faqs: Array<{ q: string; a: string; links?: Array<{ href: string; label: string }> }>;
  related: Array<{ href: string; label: string }>;
}

export function applyGuideAfterReset<T extends GuideResetFields>(guide: T, now: Date): T {
  if (!firstChipSetHasExpired(now)) return guide;
  if (guide.slug === 'use-fpl-chips-before-they-expire') {
    return applyExpireGuideAfter(guide);
  }
  if (guide.slug === 'when-to-play-fpl-chips') {
    return applyWhenToPlayAfter(guide);
  }
  return guide;
}

function applyExpireGuideAfter<T extends GuideResetFields>(guide: T): T {
  return {
    ...guide,
    title: 'Do FPL chips reset in January? First set expired at GW19',
    description:
      'Yes. The first Wildcard, Free Hit, Bench Boost and Triple Captain expired at 18:30 GMT (18:30 UTC) on Friday 1 January 2027. The second set is available from Gameweek 20 and must be used by Gameweek 38.',
    answer:
      'Yes. The first set of FPL chips expired at ' +
      CHIP_HALF_DEADLINE +
      '. Unused Wildcard, Free Hit, Bench Boost and Triple Captain chips did not carry over. The second set is available from Gameweek 20 and must be used by Gameweek 38, the end of the season.',
    sections: [
      {
        heading: 'Deadlines for Gameweeks 16 to 19',
        body: [
          'These were the last four deadlines of the first chip set. Anything still unused expired at the Gameweek 19 deadline, the last row. Each time is the same instant in GMT and UTC. The UK is on Greenwich Mean Time then, and GMT is UTC+0.',
          'On the 8 December 2026 fixture list, Gameweeks 16 to 19 each have 10 matches, one per club. No blank or double is scheduled in those weeks. That can change if fixtures are moved.',
          'All 38 gameweeks, with GMT and UTC on each row, are in the full deadline list in GMT and UTC. The 2026/27 season has the published gameweeks.',
        ],
        links: guide.sections[0]?.links,
        table: guide.sections[0]?.table,
      },
      {
        heading: 'The first Wildcard',
        body: [
          'The first Wildcard was available after your opening Gameweek until the Gameweek 19 deadline. It is unlimited transfers for one gameweek, and the new squad stays. You cannot cancel it once you have confirmed it. Saved free transfers are kept. If you had two, you still have two in the next gameweek.',
          'The second Wildcard is available from Gameweek 20 to Gameweek 38. If the first was still unused at ' +
            CHIP_RESET_CLOCK +
            ', it was lost.',
        ],
      },
      {
        heading: 'The first Free Hit',
        body: [
          'The first Free Hit was available after your opening Gameweek until the Gameweek 19 deadline. It is a squad for one gameweek, then your previous 15 come back. You cannot cancel it once it is confirmed. Saved free transfers are kept.',
          'A blank is the usual reason to play it, when postponed matches leave you short of starters. The first chip expired at ' +
            CHIP_HALF_DEADLINE +
            ' if it was still unused.',
          'Free Hit cannot be played in consecutive gameweeks. A Free Hit in Gameweek 19 cannot be active again until Gameweek 21. The second Free Hit is in the set that starts at Gameweek 20, but you cannot play it in Gameweek 20 if the first one was active in Gameweek 19.',
        ],
      },
      {
        heading: 'The first Bench Boost',
        body: [
          'The first Bench Boost ran from Gameweek 1 to Gameweek 19. It adds the points from your four substitutes for that gameweek. You can cancel it before the deadline. Automatic substitutions do not apply while it is active, because all 15 players count.',
          'A double is the usual week, because the bench can play twice. The first Bench Boost expired at ' +
            CHIP_RESET_CLOCK +
            ' if it was still unused. The second Bench Boost is available from Gameweek 20 and must be used by Gameweek 38.',
        ],
      },
      {
        heading: 'The first Triple Captain',
        body: [
          'The first Triple Captain ran from Gameweek 1 to Gameweek 19. For that gameweek your captain’s points are tripled instead of doubled. You can cancel it before the deadline. If your captain plays any minutes, the chip is spent. The vice-captain inherits the triple only if your captain records zero minutes across the gameweek.',
          'The Triple Captain resets in January. The first one expired at ' +
            CHIP_RESET_CLOCK +
            ' if it was still unused. The second is available from Gameweek 20 and must be used by Gameweek 38.',
        ],
      },
      {
        heading: 'The second chip set',
        body: [
          'You can play only one chip in a gameweek. At the Gameweek 19 deadline, unused first-half chips expired. A chip already activated for Gameweek 19 still counts for that round.',
          'The second Wildcard, Free Hit, Bench Boost and Triple Captain are available from Gameweek 20 and must be used by Gameweek 38, the end of the season. Gameweek 19 closed at ' +
            CHIP_RESET_CLOCK +
            '.',
        ],
      },
    ],
    faqs: guide.faqs.map((faq) => {
      if (faq.q === 'Does the FPL Festive Fixtures League change when chips expire?') {
        return {
          ...faq,
          a:
            'No. If you already play FPL, your regular squad is automatically entered into the Festive Fixtures League. Only these separate Gameweek 16 to 19 standings start at zero. Your squad, season points and chips do not reset for it, and you do not get extra chips. The last matches are on Sunday 3 January 2027. The first-half chips expired at ' +
            CHIP_HALF_DEADLINE +
            '.',
        };
      }
      if (faq.q === 'Do FPL chips reset in January?') {
        return {
          ...faq,
          a:
            'Yes. The first Wildcard, Free Hit, Bench Boost and Triple Captain expired at ' +
            CHIP_RESET_CLOCK +
            ', the Gameweek 19 deadline. They did not carry over. The second set is available from Gameweek 20 and must be used by Gameweek 38.',
        };
      }
      if (faq.q === 'What is the Free Hit deadline in FPL?') {
        return {
          ...faq,
          a:
            'The first Free Hit expired at ' +
            CHIP_RESET_CLOCK +
            ', the Gameweek 19 deadline, if it was still unused. The second Free Hit is available from Gameweek 20 to Gameweek 38. Free Hit cannot be played in consecutive gameweeks, so a Free Hit in Gameweek 19 cannot be active again until Gameweek 21.',
        };
      }
      if (faq.q === 'Does your Triple Captain reset in January?') {
        return {
          ...faq,
          a:
            'Yes. The first Triple Captain expired at ' +
            CHIP_RESET_CLOCK +
            ' if it was still unused. The second Triple Captain is available from Gameweek 20 and must be used by Gameweek 38. The first one did not carry over.',
        };
      }
      if (faq.q === 'Do you get another Triple Captain after Christmas?') {
        return {
          ...faq,
          a:
            'Yes. The second Triple Captain is available from Gameweek 20, after ' +
            CHIP_RESET_CLOCK +
            '. It must be used by Gameweek 38. The first one expired at the Gameweek 19 deadline if it was still unused.',
        };
      }
      if (faq.q === 'Do all FPL chips reset after Christmas?') {
        return {
          ...faq,
          a:
            'Yes. Wildcard, Free Hit, Bench Boost and Triple Captain all reset together after Christmas, at ' +
            CHIP_RESET_CLOCK +
            '. Unused first-half chips did not carry over. Each chip is available again from Gameweek 20 and must be used by Gameweek 38.',
        };
      }
      return faq;
    }),
  };
}

function applyWhenToPlayAfter<T extends GuideResetFields>(guide: T): T {
  return {
    ...guide,
    description:
      'Play Free Hit in a blank in 2026/27, when you are short of starters. You get two. The first set expired at 18:30 GMT (18:30 UTC) on 1 January 2027. The second is available from Gameweek 20.',
    sections: guide.sections.map((section) => {
      if (section.heading === 'When do FPL chips reset?') {
        return {
          ...section,
          body: [
            WHEN_TO_PLAY_RESET_ANSWER_AFTER,
            'Play Wildcard when free transfers will not fix the squad. For the other chips, judge the fixtures and likely starts before the deadline rather than saving a chip for a blank or double that may not happen.',
          ],
        };
      }
      if (section.heading === 'When to play your Wildcard') {
        return {
          ...section,
          body: [
            'You get two Wildcards, one in each half. The first expired at ' +
              CHIP_HALF_DEADLINE +
              ' if it was still unused. You cannot play Wildcard in your opening Gameweek.',
            'The second Wildcard is usually better in the spring, often somewhere in Gameweeks 27 to 33. Playing it a week or two before a big double lets you build a 15 of players who all have two games, without a hit, so Bench Boost has a full squad.',
          ],
        };
      }
      if (section.heading === 'What Bench Boost does and when to use it') {
        return {
          ...section,
          body: [
            'Bench Boost adds the points scored by your substitute goalkeeper and three outfield bench players to your gameweek score for one round. You get two, one in each half. The first expired at the Gameweek 19 deadline if it was still unused. The second is available from Gameweek 20 to Gameweek 38. Automatic substitutions do not apply while it is active, because all 15 players count.',
            'A confirmed double can be a good time if all four substitutes are likely to play twice. If no double is scheduled, choose a single gameweek when all four are likely to start and have decent fixtures. The 2025/26 bench table shows what the substitutes actually scored; Bench Boost was not played.',
          ],
        };
      }
      if (section.heading === 'Free Hit (freehit) and Triple Captain strategy') {
        return {
          ...section,
          body: [
            'Free Hit (often searched as freehit) replaces your squad for one round, then your previous 15 come back. You get two. The first expired at the Gameweek 19 deadline if it was still unused. The second is available from Gameweek 20 to Gameweek 38. You cannot play it in your opening Gameweek, and you cannot play the two Free Hits in consecutive gameweeks. Saved free transfers are kept. A blank, when you are short of starters, is the usual time. If there is no blank, look for a single gameweek when your regular starters have tough fixtures and players you do not own have better ones.',
            'Triple Captain triples your captain’s points instead of doubling them. You get two. The first expired at the Gameweek 19 deadline if it was still unused. The second is available from Gameweek 20 to Gameweek 38. A confirmed double is attractive if your captain is likely to start twice. If no double is scheduled, choose a strong single fixture for a captain you expect to start.',
          ],
        };
      }
      return section;
    }),
    faqs: guide.faqs.map((faq) => {
      if (faq.q === 'When do FPL chips reset?') {
        return { ...faq, a: WHEN_TO_PLAY_RESET_ANSWER_AFTER };
      }
      if (faq.q === 'When should you play Free Hit in FPL 2026?') {
        return {
          ...faq,
          a: 'Free Hit is usually best in a blank gameweek, when postponed fixtures leave you short of starters. If there is no blank, choose a week when your usual starters have tough fixtures and alternatives have better ones. Your old squad comes back the next week. The second Free Hit is available from Gameweek 20 to Gameweek 38.',
        };
      }
      if (faq.q === 'When to play Free Hit in FPL?') {
        return {
          ...faq,
          a: 'Consider Free Hit when fielding eleven players would otherwise cost several transfer hits. If no blank is scheduled, compare what your usual squad can do with a one-week squad instead. The second Free Hit must be used by Gameweek 38.',
        };
      }
      if (faq.q === 'When should you play Wildcard in FPL?') {
        return {
          ...faq,
          a:
            'Play Wildcard when the squad has three or more problems that free transfers will not fix, such as long-term injuries, lost starting spots, or a bad run of fixtures. You get two in 2026/27. The first expired at ' +
            CHIP_RESET_CLOCK +
            ' if it was still unused. The second is available from Gameweek 20 to Gameweek 38.',
        };
      }
      if (faq.q === 'When should you play Bench Boost in FPL?') {
        return {
          ...faq,
          a: 'Play Bench Boost when all four substitutes are likely to start. A confirmed double can offer extra points, but if none is scheduled, pick a single gameweek with good fixtures for the bench. The second Bench Boost is available from Gameweek 20 to Gameweek 38.',
        };
      }
      if (faq.q === 'When should you play Triple Captain in FPL?') {
        return {
          ...faq,
          a: 'A confirmed double is a good option if your captain is likely to start both matches. If no double is scheduled, choose a strong single fixture for a captain you expect to start. The second Triple Captain is available from Gameweek 20 to Gameweek 38.',
        };
      }
      return faq;
    }),
  };
}
