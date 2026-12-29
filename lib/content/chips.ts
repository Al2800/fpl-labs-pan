import { ChipType } from '@/types/fpl';
import {
  CHIP_HALF_DEADLINE,
  CHIP_RESET_ANSWER,
  CHIP_RESET_CLOCK,
  firstChipSetHasExpired,
} from '@/lib/content/chip-rules';
import {
  applyChipHubAfterReset,
  chipsIndexFaqsAfter,
} from '@/lib/content/chip-reset';

export interface ChipHubContent {
  id: Exclude<ChipType, 'none'>;
  slug: string;
  name: string;
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  oneLiner: string;
  /** Direct count, shown above the meaning lead. Set on Wildcard and Bench Boost. */
  countAnswer?: string;
  howItWorks: string;
  whenToPlay: string[];
  replay2025: string;
  scenario: {
    label: string;
    title: string;
    body: string;
    sourceLabel: string;
    sourcePath: string;
    sourceDetail: string;
  };
  faqs: Array<{ q: string; a: string }>;
}

export const CHIP_HUB_CONTENT: ChipHubContent[] = [
  {
    id: 'tc',
    slug: 'triple-captain',
    name: 'Triple Captain',
    metaTitle: 'How Many Triple Captains in FPL? You Get Two, First by GW19',
    metaDescription:
      'You get two Triple Captains in FPL 2026/27. Your captain’s points are tripled. Play the first before 18:30 GMT (18:30 UTC) on 1 January 2027.',
    h1: 'How many Triple Captains do you get in FPL?',
    oneLiner:
      'You get two Triple Captains in FPL, one in each half of 2026/27. For that gameweek your captain’s points are tripled. Use the first on your strongest captaincy week before ' +
      CHIP_RESET_CLOCK +
      '. A double helps if your captain plays both matches. If none is scheduled, pick a strong single fixture. The first chip does not carry over. The second is available from Gameweek 20.',
    howItWorks:
      'The selected captain scores three times their official FPL points instead of two. You get two Triple Captains, one for each half of the season. The first is available from the start and must be used by ' +
      CHIP_HALF_DEADLINE +
      '. It does not carry over. The second is available after that deadline. You can cancel Triple Captain before the deadline. If your captain plays even one minute, the chip is spent. The vice-captain only inherits the triple if your captain records zero minutes across the gameweek.',
    whenToPlay: [
      'A confirmed double gameweek featuring an elite, penalty-taking captain with two favourable home matches and little rotation risk.',
      'When that captain’s recent goal and assist numbers sit clearly ahead of the other options.',
      'A high-ceiling single gameweek only if the later doubles never give you a secure two-start option.',
      'Do not spend it on a player carrying an unresolved knock, or on two difficult away fixtures.',
    ],
    replay2025:
      'The 2025/26 reconstructive path never played Triple Captain. That is a gap in the replay, not proof the chip is a poor play.',
    scenario: {
      label: 'Arithmetic only. Triple Captain was not used.',
      title: 'GW37 captain: how the 3x multiplier changes the total',
      body:
        'In the 2025/26 GW37 replay, the optimiser captained Gabriel, who scored 6 official FPL points. His usual 2x captain return was 12 points. Triple Captain would have made it 18, a 6-point increase. This is arithmetic from the recorded 6 points, not a chip the replay played, and not a recommendation to play it in GW37.',
      sourceLabel: '2025/26 GW37 optimiser snapshot',
      sourcePath: '/seasons/2025-26/gw/37/snapshot.json',
      sourceDetail: 'Data used: validatedPlan.captain.realisedPoints (6) and multiplier (2).',
    },
    faqs: [
      {
        q: 'How many Triple Captains do you get in FPL?',
        a:
          'You get two Triple Captains in FPL, one in each half of 2026/27. The first has to be used by ' +
          CHIP_HALF_DEADLINE +
          ', or it is lost. The second is available from Gameweek 20.',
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
          'Yes, you get two Triple Captains in 2026/27, one before ' +
          CHIP_RESET_CLOCK +
          ' and one after it. Only one chip can be played in a gameweek.',
      },
      {
        q: 'Do you get another Triple Captain after Christmas?',
        a:
          'Yes. The second Triple Captain arrives from Gameweek 20 after the first expires at the Gameweek 19 deadline, ' +
          CHIP_RESET_CLOCK +
          '. Unused first-half chips do not carry over.',
      },
    ],
  },
  {
    id: 'bb',
    slug: 'bench-boost',
    name: 'Bench Boost',
    metaTitle: 'How Many Bench Boosts in FPL? You Get Two, First by GW19',
    metaDescription:
      'You get two Bench Boosts in 2026/27. It adds your four substitutes’ points. Use the first when they start, before 18:30 GMT (18:30 UTC) on 1 January 2027.',
    h1: 'How many Bench Boosts do you get in FPL?',
    countAnswer:
      'You get two Bench Boosts in FPL 2026/27. The first is usable from Gameweek 1 up to the Gameweek 19 deadline. The second runs from Gameweek 20 to Gameweek 38. An unused first Bench Boost does not carry over.',
    oneLiner:
      'You get two Bench Boosts in FPL, one in each half of 2026/27. Bench Boost adds the points from your four substitutes for one gameweek. In 2026/27, play the first when those four are starting, often in a double, before ' +
      CHIP_RESET_CLOCK +
      '. It does not carry over. The second is available from Gameweek 20.',
    howItWorks:
      'When you activate Bench Boost, the points scored by all 15 squad members count towards your gameweek total. Points from your substitute goalkeeper and three outfield bench players are added to your score. You get two Bench Boosts, one per half. The first can be used from Gameweek 1 and must be used by ' +
      CHIP_HALF_DEADLINE +
      '. It does not carry over. You can cancel it before the deadline. Because every player on your bench is already active, automatic substitutions do not apply if a starter fails to play.',
    whenToPlay: [
      'A double gameweek where your four bench players have real fixtures, often late in the season when matches are rearranged.',
      'The week after a Wildcard, once you have built a 15-man squad of starters without taking hits.',
      'A single gameweek only if all four substitutes are nailed-on starters and nobody is flagged.',
      'Do not play it with a non-playing cheap keeper, a youth player who will not feature, or a defender who only comes on for a cameo.',
    ],
    replay2025:
      'Bench Boost was never played on the 2025/26 reconstructive path. The bench points on this page are what the substitutes scored. They were not added to the gameweek total.',
    scenario: {
      label: 'Arithmetic only. Bench Boost was not used.',
      title: 'GW37 bench: what Bench Boost would have added',
      body:
        'The optimiser’s four listed substitutes scored 0, 6, 0 and 0 points in the 2025/26 GW37 replay. Adding those 6 bench points to its 70-point score gives 76, assuming the same squad and starting XI. The replay did not use Bench Boost, so 76 is arithmetic, not an observed chip score.',
      sourceLabel: '2025/26 GW37 optimiser snapshot',
      sourcePath: '/seasons/2025-26/gw/37/snapshot.json',
      sourceDetail:
        'Data used: validatedPlan.bench.realisedPoints (0 + 6 + 0 + 0) and realisedSquadTotalPoints (70).',
    },
    faqs: [
      {
        q: 'How many Bench Boosts do you get in FPL?',
        a:
          'You get two Bench Boosts in FPL 2026/27. The first is usable from Gameweek 1 up to the Gameweek 19 deadline at ' +
          CHIP_RESET_CLOCK +
          '. The second runs from Gameweek 20 to Gameweek 38. An unused first Bench Boost does not carry over.',
      },
      {
        q: 'Do you get a second Bench Boost?',
        a:
          'Yes. You get a second Bench Boost in 2026/27. It runs from Gameweek 20 to Gameweek 38, after the first expires at the Gameweek 19 deadline, ' +
          CHIP_RESET_CLOCK +
          '. An unused first Bench Boost does not carry over.',
      },
      {
        q: 'When does the Bench Boost reset?',
        a:
          'The Bench Boost resets at ' +
          CHIP_RESET_CLOCK +
          ', the Gameweek 19 deadline. The first Bench Boost does not carry over. The second Bench Boost is available from Gameweek 20 to Gameweek 38.',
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
          'Yes, you get two Bench Boosts in 2026/27. One lasts until ' +
          CHIP_RESET_CLOCK +
          ' and one is for the second half. The first does not carry over.',
      },
      {
        q: 'How does Bench Boost work in FPL?',
        a: 'Bench Boost adds the points from your substitute goalkeeper and your three outfield bench players. You can cancel it before the deadline. You can play it in a single gameweek. A double gives those bench players two matches.',
      },
    ],
  },
  {
    id: 'fh',
    slug: 'free-hit',
    name: 'Free Hit',
    metaTitle: 'What Is a Free Hit in FPL? You Get Two, First by GW19',
    metaDescription:
      'A free hit in FPL (freehit) is a one-week squad. You get two in 2026/27. Play the first before 18:30 GMT (18:30 UTC) on 1 January 2027.',
    h1: 'What is a free hit in FPL?',
    oneLiner:
      'A free hit in FPL, also written freehit, is a squad for one gameweek, and you get two in 2026/27. You can make as many transfers as you like that week, with no points hit, and your previous 15 come back afterwards. The first expires at ' +
      CHIP_RESET_CLOCK +
      '. If there is no blank, look for a week when a temporary squad would clearly improve on yours. You cannot play it in your opening Gameweek or in consecutive gameweeks. If you want the new squad to stay, that is a Wildcard.',
    howItWorks:
      'Free Hit lets you make unlimited transfers for a single gameweek with no points hit. At the next deadline your squad goes back to how it was at the start of that gameweek. You get two Free Hits. The first is available after your opening Gameweek and must be played by ' +
      CHIP_HALF_DEADLINE +
      '. The second is available after that deadline. Free Hit cannot be played in consecutive gameweeks, so a Free Hit in Gameweek 19 blocks Gameweek 20. You confirm it with your transfers, and you cannot cancel it once it is confirmed. Saved free transfers are kept for the following gameweek.',
    whenToPlay: [
      'A blank gameweek, when postponed matches leave a lot of your squad without a fixture.',
      'When you would otherwise take a heavy hit just to field a legal starting eleven.',
      'A big double only if your season squad is aimed at the wrong clubs and you want a one-week side.',
      'Skip it for a small fixture swing, or to chase one captain, when you already have a full side.',
    ],
    replay2025:
      'No Free Hit was played in the 2025/26 replay. Gameweek 31 and Gameweek 34 are the blank weeks in the squad files. The card below is that record, not a Free Hit score.',
    scenario: {
      label: '2025/26 replay record. No Free Hit was played.',
      title: 'Blank weeks in the 2025/26 replay',
      body:
        'The blank-week card on this page is built from the GW31 and GW34 squad files. The replay did not play Free Hit, and it does not contain a Free Hit squad or an alternative score.',
      sourceLabel: '2025/26 GW34 and GW31 snapshots',
      sourcePath: '/seasons/2025-26/gw/34',
      sourceDetail: 'Also see Gameweek 31 and the season download.',
    },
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
          'You get two free hits in FPL 2026/27, one in each half of the season. The first has to be played by ' +
          CHIP_HALF_DEADLINE +
          '. You cannot play Free Hit in your opening Gameweek. A Free Hit in Gameweek 19 blocks Gameweek 20.',
      },
      {
        q: 'What is freehit?',
        a: 'Freehit is the Free Hit chip written as one word. It is a squad for one gameweek in FPL, and you get two in 2026/27.',
      },
    ],
  },
  {
    id: 'wc',
    slug: 'wildcard',
    name: 'Wildcard',
    metaTitle: 'How Many Wildcards in FPL? You Get Two, First by GW19',
    metaDescription:
      'You get two Wildcards in 2026/27. A Wildcard means unlimited free transfers. The new squad stays. Use the first before 18:30 GMT (18:30 UTC) on 1 January 2027.',
    h1: 'How many Wildcards do you get in FPL?',
    countAnswer:
      'You get two Wildcards in FPL 2026/27. The first is available after your opening Gameweek (from Gameweek 2 if you started in Gameweek 1) until the Gameweek 19 deadline. The second runs from Gameweek 20 to Gameweek 38. They do not carry over.',
    oneLiner:
      'Wildcard in FPL means unlimited free transfers for one gameweek, the new squad stays, and you get two in 2026/27. In 2026/27, play the first when several players are injured or the fixtures have gone against you, before ' +
      CHIP_RESET_CLOCK +
      '. You cannot play it in your opening Gameweek. If everyone is still starting, wait. The second is available after that deadline.',
    howItWorks:
      'Wildcard gives you unlimited free transfers for one gameweek, and the new squad stays. You get two. The first is available after your opening Gameweek and must be played by ' +
      CHIP_HALF_DEADLINE +
      '. You cannot play it in your opening Gameweek. The second is available after that deadline, for the rest of the season. They do not carry over. You play it when you confirm transfers, and you cannot cancel it once it is played. Hits already taken earlier that gameweek are wiped, because transfers already made become free. Saved free transfers are kept. If a player you sell has risen in price, you still keep only half the profit, rounded down to £0.1m.',
    whenToPlay: [
      'Ahead of a fixture swing, once you know who is actually starting. If your first Wildcard was still unused at the Gameweek 16 deadline, that was the last week it covered Gameweeks 17, 18 and 19 as well.',
      'When three or more problems have piled up (injuries, lost minutes, a bad run) and free transfers will not fix them.',
      'Over an international break, if you need the extra time to move the squad.',
      'In the spring, a week or two before a double, so the Bench Boost has 15 starters.',
      'Do not burn it after one poor gameweek if the minutes and the fixtures are still fine.',
    ],
    replay2025:
      'Wildcard was never played on the 2025/26 reconstructive path, including before the Gameweek 34 blank. Chip planning is the largest gap before treating 2,010 as a complete-policy score.',
    scenario: {
      label: '2025/26 replay context. Wildcard was not used.',
      title: 'The season totals do not measure Wildcard value',
      body:
        'The optimiser finished on 2,010 points and the template on 1,990. Neither path used a chip. The 20-point gap compares those recorded squad paths. It does not show what a Wildcard would have added.',
      sourceLabel: '2025/26 season replay snapshot',
      sourcePath: '/seasons/2025-26/snapshot.json',
      sourceDetail: 'Data used: optimiserPoints (2010), templatePoints (1990) and chipsPlayed (empty).',
    },
    faqs: [
      {
        q: 'How many Wildcards do you get in FPL?',
        a:
          'You get two Wildcards in FPL 2026/27. The first is available after your opening Gameweek (from Gameweek 2 if you started in Gameweek 1) until the Gameweek 19 deadline at ' +
          CHIP_RESET_CLOCK +
          '. The second runs from Gameweek 20 to Gameweek 38. They do not carry over.',
      },
      {
        q: 'When does the FPL Wildcard reset?',
        a:
          'The FPL Wildcard resets at ' +
          CHIP_RESET_CLOCK +
          ', the Gameweek 19 deadline. The first Wildcard does not carry over. The second Wildcard is available from Gameweek 20 to Gameweek 38.',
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
];

/** Dated Gameweek 17 to 19 note. Phrased so it still reads after those deadlines. */
export const FIRST_BENCH_BOOST_GW17 = {
  heading: 'Still holding your first Bench Boost before Gameweek 17?',
  intro:
    'If your first Bench Boost is still unused when the Gameweek 17 deadline arrives, Gameweek 17, Gameweek 18 and Gameweek 19 are the last first-half weeks to play it. The first chip expires at the Gameweek 19 deadline. It does not carry over.',
  listLead: 'These are the three deadlines, in GMT and UTC.',
  oneChip:
    'You can play only one chip in a gameweek. If you still hold several unused first-half chips, spread them across Gameweek 17, Gameweek 18 and Gameweek 19. With those three weeks left, you can still play three unused first-half chips, one in each week. A fourth unused first-half chip would expire at the Gameweek 19 deadline.',
  weigh:
    'On 24 December 2026, Gameweek 17, Gameweek 18 and Gameweek 19 each had 10 matches. All 20 clubs played once in each of those gameweeks. No blank or double was scheduled, so a Bench Boost in these weeks is a normal single-fixture week. Weigh the three weeks from your own bench. Ask if all 15 players are likely to play. A substitute who does not play scores zero. Automatic substitutions do not step in while Bench Boost is active. Check flags before each deadline. If you wait for Gameweek 19, you will have seen Gameweek 17 and Gameweek 18 first. Gameweek 19 is still the last week. If a bench player is a doubt then, the unused first Bench Boost is lost. You can cancel Bench Boost before the deadline.',
  expiry:
    'The first Bench Boost expires at ' +
    CHIP_RESET_CLOCK +
    ', the Gameweek 19 deadline. The second Bench Boost is available from Gameweek 20 to Gameweek 38.',
} as const;

/** Dated Gameweek 18 and 19 note. Phrased so it still reads after those deadlines. */
export const FIRST_TRIPLE_CAPTAIN_GW18 = {
  heading: 'First Triple Captain: the Gameweek 18 and 19 cutoffs',
  intro:
    'If you have not used your first Triple Captain, you can use it once in either Gameweek 18 or 19 before the Gameweek 18 cutoff on Tuesday 29 December 2026 at 18:00 GMT. After that cutoff you can only activate it for Gameweek 19, before Friday 1 January 2027 at 18:30 GMT. It expires unused at that deadline, but if already activated for Gameweek 19 it still scores in that round.',
  listLead: 'These are the two deadlines, in GMT and UTC.',
  oneChip:
    'You can play only one chip in a gameweek. If Bench Boost, Free Hit or Wildcard is also unused, you cannot play it in the same week as Triple Captain. Before the Gameweek 18 cutoff, two eligible first-half chips can fit across those two weeks; after it, at most one can fit before the Gameweek 19 cutoff.',
  weigh:
    'On 21 December 2026, Gameweek 18 and Gameweek 19 each had 10 matches. All 20 clubs played once in each of those gameweeks. No blank or double was scheduled, so Triple Captain triples one match in either week. Look at the captain you would pick in each week. Check that the player is expected to start, and check flags before the deadline. If you wait for Gameweek 19, you will have seen Gameweek 18 first. Gameweek 19 is still the last week. If your captain is a doubt then, the unused first Triple Captain is lost. If you play it in Gameweek 18, that is the week it scores. You can cancel Triple Captain before the deadline. If your captain plays any minutes, the chip is spent.',
  expiry:
    'The first Triple Captain expires at ' +
    CHIP_RESET_CLOCK +
    ', the Gameweek 19 deadline. The second Triple Captain is available from Gameweek 20 to Gameweek 38.',
} as const;

/** Dated Gameweek 16 note. Phrased so it still reads after that deadline. */
export const FIRST_WILDCARD_GW16 = {
  heading: 'Still have your first Wildcard before Gameweek 16?',
  intro:
    'If your first Wildcard was still unused at the Gameweek 16 deadline, Gameweek 16 was the last week that still covered four first-half gameweeks. A Wildcard played for Gameweek 16 keeps the new squad for Gameweek 17, Gameweek 18 and Gameweek 19. A later Wildcard covers fewer first-half weeks.',
  listLead: 'These are the four deadlines, in GMT and UTC.',
  oneChip:
    'You can play only one chip in a gameweek. If all four first-half chips were still unused, Gameweek 16 was the last week to start using them all.',
  expiry:
    'The first Wildcard expires at ' +
    CHIP_RESET_CLOCK +
    ', the Gameweek 19 deadline. It does not carry over. The second Wildcard runs from Gameweek 20 to Gameweek 38.',
  fixtures:
    'On 14 December 2026, Gameweeks 16 to 19 each had 10 matches. All 20 clubs played once in each of those gameweeks. No blank or double was scheduled.',
} as const;

export function getChipHub(slug: string, now: Date = new Date()): ChipHubContent | null {
  const hub = CHIP_HUB_CONTENT.find((item) => item.slug === slug || item.id === slug) ?? null;
  return hub ? applyChipHubAfterReset(hub, now) : null;
}

export function getChipHubs(now: Date = new Date()): ChipHubContent[] {
  return CHIP_HUB_CONTENT.map((hub) => applyChipHubAfterReset(hub, now, { indexCard: true }));
}

export interface ChipIndexFaq {
  q: string;
  a: string;
  links?: Array<{ href: string; label: string }>;
}

export const CHIPS_INDEX_FAQS: ChipIndexFaq[] = [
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
    a: CHIP_RESET_ANSWER,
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
      'Yes. FPL chips reset at ' +
      CHIP_RESET_CLOCK +
      ', the Gameweek 19 deadline. The first Wildcard, Free Hit, Bench Boost and Triple Captain do not carry over. A new set of four is available from Gameweek 20.',
    links: [
      { href: '/chips/wildcard', label: 'Wildcard' },
      { href: '/chips/free-hit', label: 'Free Hit' },
      { href: '/chips/bench-boost', label: 'Bench Boost' },
      { href: '/chips/triple-captain', label: 'Triple Captain' },
    ],
  },
  {
    q: 'How many FPL chips do you get?',
    a:
      'You get eight FPL chips in 2026/27: two Triple Captains, two Bench Boosts, two Free Hits and two Wildcards. The first of each is lost if it is still unused at ' +
      CHIP_RESET_CLOCK +
      ', the Gameweek 19 deadline.',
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
      'Chips in FPL reset at ' +
      CHIP_RESET_CLOCK +
      ', when the Gameweek 19 deadline passes. You then have a fresh Wildcard, Free Hit, Bench Boost and Triple Captain from Gameweek 20.',
    links: [
      { href: '/chips/wildcard', label: 'Wildcard' },
      { href: '/chips/free-hit', label: 'Free Hit' },
      { href: '/chips/bench-boost', label: 'Bench Boost' },
      { href: '/chips/triple-captain', label: 'Triple Captain' },
    ],
  },
];

export function getChipsIndexFaqs(now: Date = new Date()): ChipIndexFaq[] {
  return firstChipSetHasExpired(now) ? chipsIndexFaqsAfter() : CHIPS_INDEX_FAQS;
}
