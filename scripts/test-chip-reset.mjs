// Run with Node 22.18+ (node --test scripts/test-chip-reset.mjs).
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CHIP_RESET_ANSWER,
  CHIP_RESET_ANSWER_AFTER,
  CHIP_RESET_AT,
  CHIP_RESET_CLOCK,
  firstChipSetHasExpired,
} from '../lib/content/chip-rules.ts';
import {
  CHIPS_INDEX_DESCRIPTION_BEFORE,
  CHIPS_INDEX_TITLE_BEFORE,
  applyChipHubAfterReset,
  applyGuideAfterReset,
  chipHubExpiryLead,
  chipsIndexDescription,
  chipsIndexH1,
  chipsIndexLead,
  chipsIndexTitle,
  whenToPlayExpiryNote,
} from '../lib/content/chip-reset.ts';
import { DEADLINE_ROWS } from '../lib/content/deadlines-2026-27.ts';

const before = new Date(Date.parse(CHIP_RESET_AT) - 1);
const atLock = new Date(CHIP_RESET_AT);
const after = new Date(Date.parse(CHIP_RESET_AT) + 1);

const tripleCaptainBefore = {
  id: 'tc',
  slug: 'triple-captain',
  name: 'Triple Captain',
  metaTitle: 'How Many Triple Captains in FPL? You Get Two, First by GW19',
  metaDescription:
    'You get two Triple Captains in FPL 2026/27. Your captain’s points are tripled. Play the first before 18:30 GMT (18:30 UTC) on 1 January 2027.',
  h1: 'How many Triple Captains do you get in FPL?',
  oneLiner: 'before-tc',
  howItWorks: 'before-tc-how',
  whenToPlay: [],
  faqs: [{ q: 'Do you get two Triple Captains in FPL?', a: 'before' }],
};

const benchBoostBefore = {
  id: 'bb',
  slug: 'bench-boost',
  name: 'Bench Boost',
  metaTitle: 'How Many Bench Boosts in FPL? You Get Two, First by GW19',
  metaDescription:
    'You get two Bench Boosts in 2026/27. It adds your four substitutes’ points. Use the first when they start, before 18:30 GMT (18:30 UTC) on 1 January 2027.',
  h1: 'How many Bench Boosts do you get in FPL?',
  countAnswer:
    'You get two Bench Boosts in FPL 2026/27. The first is usable from Gameweek 1 up to the Gameweek 19 deadline. The second runs from Gameweek 20 to Gameweek 38. An unused first Bench Boost does not carry over.',
  oneLiner: 'before-bb',
  howItWorks: 'before-bb-how',
  whenToPlay: [],
  faqs: [{ q: 'How many Bench Boosts do you get in FPL?', a: 'before-bb-faq' }],
};

test('the first chip set expires at the Gameweek 19 lock, not one millisecond earlier', () => {
  const gw19 = DEADLINE_ROWS.find((row) => row.id === 19);
  assert.equal(gw19?.deadlineTime, CHIP_RESET_AT);
  assert.equal(CHIP_RESET_CLOCK, '18:30 GMT (18:30 UTC) on Friday 1 January 2027');
  assert.equal(firstChipSetHasExpired(before), false);
  assert.equal(firstChipSetHasExpired(atLock), true);
  assert.equal(firstChipSetHasExpired(after), true);
});

test('chips hub copy stays as it is before the deadline and switches after', () => {
  assert.equal(chipsIndexTitle(before), CHIPS_INDEX_TITLE_BEFORE);
  assert.equal(chipsIndexDescription(before), CHIPS_INDEX_DESCRIPTION_BEFORE);
  assert.equal(chipsIndexH1(before), 'What are FPL chips, and when do they reset?');
  assert.match(chipsIndexLead(before), /They reset at 18:30 GMT \(18:30 UTC\) on Friday 1 January 2027/);
  assert.match(chipsIndexLead(before), /Each deadline left through Gameweek 19/);

  assert.equal(chipsIndexTitle(atLock), 'FPL Chips: First Set Expired, Second Set from GW20');
  assert.match(chipsIndexDescription(after), /expired at 18:30 GMT \(18:30 UTC\) on 1 January 2027/);
  assert.match(chipsIndexDescription(after), /Gameweek 20/);
  assert.match(chipsIndexDescription(after), /Gameweek 38/);
  assert.equal(chipsIndexH1(after), 'What are FPL chips, and when did they reset?');
  assert.match(chipsIndexLead(after), /The first set expired at/);
  assert.match(chipsIndexLead(after), /Gameweek 38, the end of the season/);
  assert.equal(CHIP_RESET_ANSWER.includes('reset at'), true);
  assert.equal(CHIP_RESET_ANSWER_AFTER.includes('expired at'), true);
});

test('chip hub pages keep current copy before the lock and switch after it', () => {
  assert.deepEqual(applyChipHubAfterReset(tripleCaptainBefore, before), tripleCaptainBefore);
  const tripleAfter = applyChipHubAfterReset(tripleCaptainBefore, after);
  assert.equal(tripleAfter.metaTitle, 'How Many Triple Captains in FPL? You Get Two, Second from GW20');
  assert.match(tripleAfter.metaDescription ?? '', /expired at 18:30 GMT \(18:30 UTC\)/);
  assert.match(tripleAfter.faqs[0].a, /Gameweek 38/);

  assert.deepEqual(applyChipHubAfterReset(benchBoostBefore, before), benchBoostBefore);
  const benchAfter = applyChipHubAfterReset(benchBoostBefore, after);
  assert.equal(benchAfter.metaTitle, 'How Many Bench Boosts in FPL? You Get Two, Second from GW20');
  assert.match(benchAfter.metaDescription ?? '', /expired at 18:30 GMT \(18:30 UTC\)/);
  assert.match(benchAfter.countAnswer ?? '', /first expired at/);
  assert.match(benchAfter.countAnswer ?? '', /Gameweek 20 to Gameweek 38/);
  assert.match(benchAfter.faqs[0].a, /Gameweek 38/);
  const benchCard = applyChipHubAfterReset(benchBoostBefore, after, { indexCard: true });
  assert.match(benchCard.oneLiner, /expired at/);
  assert.equal(benchCard.metaTitle, benchBoostBefore.metaTitle);

  assert.match(chipHubExpiryLead('Free Hit', before), /lost if you have not used it by/);
  assert.match(chipHubExpiryLead('Free Hit', after), /expired at/);
  assert.match(chipHubExpiryLead('Free Hit', after), /Gameweek 20/);
  assert.match(chipHubExpiryLead('Bench Boost', before), /lost if you have not used it by/);
  assert.match(chipHubExpiryLead('Bench Boost', after), /expired at/);
  assert.match(chipHubExpiryLead('Bench Boost', after), /Gameweek 20/);
});

test('chip guides keep current titles before the deadline and switch after', () => {
  const expireGuide = {
    slug: 'use-fpl-chips-before-they-expire',
    title: 'Do FPL chips reset in January? Plan Gameweeks 16 to 19',
    description:
      'Yes. The first Wildcard, Free Hit, Bench Boost and Triple Captain expire at 18:30 GMT (18:30 UTC) on Friday 1 January 2027. Plan Gameweeks 16 to 19 before they go.',
    answer: 'before-answer',
    sections: [{ heading: 'Deadlines for Gameweeks 16 to 19', body: ['before'], links: [], table: { caption: 't', headers: [], rows: [] } }],
    faqs: [{ q: 'Do FPL chips reset in January?', a: 'before-faq' }],
    related: [],
  };
  const whenGuide = {
    slug: 'when-to-play-fpl-chips',
    title: 'When to play Free Hit in FPL 2026: a blank week',
    description:
      'Play Free Hit in a blank in 2026/27, when you are short of starters. You get two. The first has to be used by 18:30 GMT (18:30 UTC) on 1 January 2027.',
    answer: 'before-when',
    sections: [
      { heading: 'When do FPL chips reset?', body: ['before-reset'] },
      { heading: 'When to play your Wildcard', body: ['before-wc'] },
    ],
    faqs: [{ q: 'When do FPL chips reset?', a: 'before-faq' }],
    related: [],
  };

  assert.deepEqual(applyGuideAfterReset(expireGuide, before), expireGuide);
  assert.deepEqual(applyGuideAfterReset(whenGuide, before), whenGuide);

  const expireAfter = applyGuideAfterReset(expireGuide, after);
  assert.equal(expireAfter.title, 'Do FPL chips reset in January? First set expired at GW19');
  assert.match(expireAfter.description, /expired at 18:30 GMT \(18:30 UTC\)/);
  assert.match(expireAfter.answer, /Gameweek 38/);
  assert.match(expireAfter.faqs[0].a, /expired at/);

  const whenAfter = applyGuideAfterReset(whenGuide, after);
  assert.match(whenAfter.description, /first set expired/);
  assert.match(whenAfter.faqs[0].a, /expired at/);
  assert.match(whenToPlayExpiryNote(before).body, /start by Gameweek 16/);
  assert.match(whenToPlayExpiryNote(after).body, /second set is available from Gameweek 20/);
});
