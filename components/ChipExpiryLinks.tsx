import Link from 'next/link';
import { FIRST_BENCH_BOOST_GW17, FIRST_TRIPLE_CAPTAIN_GW18, FIRST_WILDCARD_GW16 } from '@/lib/content/chips';
import { CHIP_EXPIRY_PLAN_PATH, CHIP_RESET_CLOCK } from '@/lib/content/chip-rules';
import { DEADLINE_ROWS, DEADLINES_GUIDE_PATH } from '@/lib/content/deadlines-2026-27';

const linkClass = 'underline underline-offset-2';

function PlanLink() {
  return (
    <Link href={CHIP_EXPIRY_PLAN_PATH} className={linkClass}>
      Gameweek 16 to 19 plan for chips that expire
    </Link>
  );
}

function DeadlinesLink() {
  return (
    <Link href={DEADLINES_GUIDE_PATH} className={linkClass}>
      full deadline list in GMT and UTC
    </Link>
  );
}

const FIRST_HALF_GAMEWEEKS = [16, 17, 18, 19] as const;
const LAST_TRIPLE_CAPTAIN_GAMEWEEKS = [18, 19] as const;
const LAST_BENCH_BOOST_GAMEWEEKS = [17, 18, 19] as const;

function deadlineRowsFor(ids: readonly number[]) {
  return ids.map((id) => {
    const row = DEADLINE_ROWS.find((item) => item.id === id);
    if (!row) {
      throw new Error(`Missing Gameweek ${id} deadline`);
    }
    return row;
  });
}

function firstHalfDeadlineRows() {
  return deadlineRowsFor(FIRST_HALF_GAMEWEEKS);
}

/**
 * Deadlines for a first Wildcard still unused at Gameweek 16.
 * Replaces the short Wildcard note so the two guide links appear once.
 */
export function FirstWildcardTiming() {
  const rows = firstHalfDeadlineRows();
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{FIRST_WILDCARD_GW16.heading}</h2>
      <p className="text-neutral-800 leading-relaxed">{FIRST_WILDCARD_GW16.intro}</p>
      <p className="text-neutral-800 leading-relaxed">{FIRST_WILDCARD_GW16.listLead}</p>
      <ul className="list-disc pl-5 space-y-2 text-neutral-800">
        {rows.map((row) => (
          <li key={row.id}>
            Gameweek {row.id}: <time dateTime={row.deadlineTime}>{row.paired}</time> on {row.dayAndDate}
          </li>
        ))}
      </ul>
      <p className="text-neutral-800 leading-relaxed">{FIRST_WILDCARD_GW16.oneChip}</p>
      <p className="text-neutral-800 leading-relaxed">{FIRST_WILDCARD_GW16.expiry}</p>
      <p className="text-neutral-800 leading-relaxed">{FIRST_WILDCARD_GW16.fixtures}</p>
      <p className="text-neutral-800 leading-relaxed">
        The <PlanLink /> says where each chip fits. Every gameweek deadline is in the <DeadlinesLink />.
      </p>
    </section>
  );
}

/**
 * Deadlines for a first Triple Captain still unused at Gameweek 18.
 * Sits under the short Triple Captain note so the two guide links stay on the page.
 */
export function FirstTripleCaptainTiming() {
  const rows = deadlineRowsFor(LAST_TRIPLE_CAPTAIN_GAMEWEEKS);
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{FIRST_TRIPLE_CAPTAIN_GW18.heading}</h2>
      <p className="text-neutral-800 leading-relaxed">{FIRST_TRIPLE_CAPTAIN_GW18.intro}</p>
      <p className="text-neutral-800 leading-relaxed">{FIRST_TRIPLE_CAPTAIN_GW18.listLead}</p>
      <ul className="list-disc pl-5 space-y-2 text-neutral-800">
        {rows.map((row) => (
          <li key={row.id}>
            Gameweek {row.id}: <time dateTime={row.deadlineTime}>{row.paired}</time> on {row.dayAndDate}
          </li>
        ))}
      </ul>
      <p className="text-neutral-800 leading-relaxed">{FIRST_TRIPLE_CAPTAIN_GW18.oneChip}</p>
      <p className="text-neutral-800 leading-relaxed">{FIRST_TRIPLE_CAPTAIN_GW18.weigh}</p>
      <p className="text-neutral-800 leading-relaxed">{FIRST_TRIPLE_CAPTAIN_GW18.expiry}</p>
      <p className="text-neutral-800 leading-relaxed">
        The <PlanLink /> says where each chip fits. Every gameweek deadline is in the <DeadlinesLink />.
      </p>
    </section>
  );
}

/**
 * Deadlines for a first Bench Boost still unused before Gameweek 17.
 * Sits under the short Bench Boost note so the two guide links stay on the page.
 */
export function FirstBenchBoostTiming() {
  const rows = deadlineRowsFor(LAST_BENCH_BOOST_GAMEWEEKS);
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{FIRST_BENCH_BOOST_GW17.heading}</h2>
      <p className="text-neutral-800 leading-relaxed">{FIRST_BENCH_BOOST_GW17.intro}</p>
      <p className="text-neutral-800 leading-relaxed">{FIRST_BENCH_BOOST_GW17.listLead}</p>
      <ul className="list-disc pl-5 space-y-2 text-neutral-800">
        {rows.map((row) => (
          <li key={row.id}>
            Gameweek {row.id}: <time dateTime={row.deadlineTime}>{row.paired}</time> on {row.dayAndDate}
          </li>
        ))}
      </ul>
      <p className="text-neutral-800 leading-relaxed">{FIRST_BENCH_BOOST_GW17.oneChip}</p>
      <p className="text-neutral-800 leading-relaxed">{FIRST_BENCH_BOOST_GW17.weigh}</p>
      <p className="text-neutral-800 leading-relaxed">{FIRST_BENCH_BOOST_GW17.expiry}</p>
      <p className="text-neutral-800 leading-relaxed">
        The <PlanLink /> says where each chip fits. Every gameweek deadline is in the <DeadlinesLink />.
      </p>
    </section>
  );
}

/**
 * Short note under the lead on the chips hub and Free Hit, Bench Boost and Triple Captain.
 * The Wildcard page uses FirstWildcardTiming instead of this note.
 */
export function ChipExpiryLinks({ page }: { page: 'index' | 'tc' | 'bb' | 'fh' }) {
  return (
    <p className="border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-800 leading-relaxed">
      {page === 'index' ? (
        <>
          Gameweeks 16 to 19 are the last weeks for the first chip set, which expires at {CHIP_RESET_CLOCK}.
          The <PlanLink /> says where Wildcard, Free Hit, Bench Boost and Triple Captain fit, and the{' '}
          <DeadlinesLink /> lists every gameweek.
        </>
      ) : null}
      {page === 'fh' ? (
        <>
          On the 8 December 2026 fixture list, Gameweeks 16 to 19 are not blanks. Consider the first Free Hit
          when you are short of starters. If you use it in Gameweek 19, the next one cannot be used in Gameweek 20. Those dates are in the <PlanLink /> and the <DeadlinesLink />.
        </>
      ) : null}
      {page === 'bb' ? (
        <>
          There is no double in Gameweeks 16 to 19 on the 23 November 2026 fixture list, so play the first
          Bench Boost in a week when your four substitutes start, before {CHIP_RESET_CLOCK}. The <PlanLink />{' '}
          goes through those four weeks, and the <DeadlinesLink /> has the clock times.
        </>
      ) : null}
      {page === 'tc' ? (
        <>
          There is no double in Gameweeks 16 to 19 on the 23 November 2026 fixture list, so play the first
          Triple Captain in the week you trust your captain for one match, before {CHIP_RESET_CLOCK}. The{' '}
          <PlanLink /> and the <DeadlinesLink /> list those four weeks.
        </>
      ) : null}
    </p>
  );
}
