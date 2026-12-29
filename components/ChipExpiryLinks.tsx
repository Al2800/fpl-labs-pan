import Link from 'next/link';
import { FIRST_BENCH_BOOST_GW17, FIRST_TRIPLE_CAPTAIN_GW18, FIRST_WILDCARD_GW16 } from '@/lib/content/chips';
import { CHIP_EXPIRY_PLAN_PATH, CHIP_RESET_CLOCK, firstChipSetHasExpired } from '@/lib/content/chip-rules';
import { FIRST_BENCH_BOOST_AFTER, FIRST_TRIPLE_CAPTAIN_AFTER, FIRST_WILDCARD_AFTER } from '@/lib/content/chip-reset';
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
  const copy = firstChipSetHasExpired(new Date()) ? FIRST_WILDCARD_AFTER : FIRST_WILDCARD_GW16;
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{copy.heading}</h2>
      <p className="text-neutral-800 leading-relaxed">{copy.intro}</p>
      <p className="text-neutral-800 leading-relaxed">{copy.listLead}</p>
      <ul className="list-disc pl-5 space-y-2 text-neutral-800">
        {rows.map((row) => (
          <li key={row.id}>
            Gameweek {row.id}: <time dateTime={row.deadlineTime}>{row.paired}</time> on {row.dayAndDate}
          </li>
        ))}
      </ul>
      <p className="text-neutral-800 leading-relaxed">{copy.oneChip}</p>
      <p className="text-neutral-800 leading-relaxed">{copy.expiry}</p>
      <p className="text-neutral-800 leading-relaxed">{copy.fixtures}</p>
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
  const copy = firstChipSetHasExpired(new Date()) ? FIRST_TRIPLE_CAPTAIN_AFTER : FIRST_TRIPLE_CAPTAIN_GW18;
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{copy.heading}</h2>
      <p className="text-neutral-800 leading-relaxed">{copy.intro}</p>
      <p className="text-neutral-800 leading-relaxed">{copy.listLead}</p>
      <ul className="list-disc pl-5 space-y-2 text-neutral-800">
        {rows.map((row) => (
          <li key={row.id}>
            Gameweek {row.id}: <time dateTime={row.deadlineTime}>{row.paired}</time> on {row.dayAndDate}
          </li>
        ))}
      </ul>
      <p className="text-neutral-800 leading-relaxed">{copy.oneChip}</p>
      <p className="text-neutral-800 leading-relaxed">{copy.weigh}</p>
      <p className="text-neutral-800 leading-relaxed">{copy.expiry}</p>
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
  const copy = firstChipSetHasExpired(new Date()) ? FIRST_BENCH_BOOST_AFTER : FIRST_BENCH_BOOST_GW17;
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{copy.heading}</h2>
      <p className="text-neutral-800 leading-relaxed">{copy.intro}</p>
      <p className="text-neutral-800 leading-relaxed">{copy.listLead}</p>
      <ul className="list-disc pl-5 space-y-2 text-neutral-800">
        {rows.map((row) => (
          <li key={row.id}>
            Gameweek {row.id}: <time dateTime={row.deadlineTime}>{row.paired}</time> on {row.dayAndDate}
          </li>
        ))}
      </ul>
      <p className="text-neutral-800 leading-relaxed">{copy.oneChip}</p>
      <p className="text-neutral-800 leading-relaxed">{copy.weigh}</p>
      <p className="text-neutral-800 leading-relaxed">{copy.expiry}</p>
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
  const expired = firstChipSetHasExpired(new Date());
  return (
    <p className="border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-800 leading-relaxed">
      {page === 'index' ? (
        expired ? (
          <>
            The first chip set expired at {CHIP_RESET_CLOCK}, the Gameweek 19 deadline. The second Wildcard,
            Free Hit, Bench Boost and Triple Captain are available from Gameweek 20 and must be used by
            Gameweek 38. The <PlanLink /> is the Gameweek 16 to 19 record, and the <DeadlinesLink /> lists
            every gameweek.
          </>
        ) : (
          <>
            Gameweeks 16 to 19 are the last weeks for the first chip set, which expires at {CHIP_RESET_CLOCK}.
            The <PlanLink /> says where Wildcard, Free Hit, Bench Boost and Triple Captain fit, and the{' '}
            <DeadlinesLink /> lists every gameweek.
          </>
        )
      ) : null}
      {page === 'fh' ? (
        expired ? (
          <>
            The first Free Hit expired at {CHIP_RESET_CLOCK} if it was still unused. The second Free Hit is
            available from Gameweek 20 and must be used by Gameweek 38. Free Hit cannot be played in
            consecutive gameweeks. Those dates are in the <PlanLink /> and the <DeadlinesLink />.
          </>
        ) : (
          <>
            On the 8 December 2026 fixture list, Gameweeks 16 to 19 are not blanks. Consider the first Free Hit
            when you are short of starters. If you use it in Gameweek 19, the next one cannot be used in Gameweek 20. Those dates are in the <PlanLink /> and the <DeadlinesLink />.
          </>
        )
      ) : null}
      {page === 'bb' ? (
        expired ? (
          <>
            The first Bench Boost expired at {CHIP_RESET_CLOCK} if it was still unused. The second is
            available from Gameweek 20 and must be used by Gameweek 38. The <PlanLink /> and the{' '}
            <DeadlinesLink /> list the first-half weeks and every gameweek deadline.
          </>
        ) : (
          <>
            There is no double in Gameweeks 16 to 19 on the 23 November 2026 fixture list, so play the first
            Bench Boost in a week when your four substitutes start, before {CHIP_RESET_CLOCK}. The <PlanLink />{' '}
            goes through those four weeks, and the <DeadlinesLink /> has the clock times.
          </>
        )
      ) : null}
      {page === 'tc' ? (
        expired ? (
          <>
            The first Triple Captain expired at {CHIP_RESET_CLOCK} if it was still unused. The second is
            available from Gameweek 20 and must be used by Gameweek 38. The <PlanLink /> and the{' '}
            <DeadlinesLink /> list the first-half weeks and every gameweek deadline.
          </>
        ) : (
          <>
            There is no double in Gameweeks 16 to 19 on the 23 November 2026 fixture list, so play the first
            Triple Captain in the week you trust your captain for one match, before {CHIP_RESET_CLOCK}. The{' '}
            <PlanLink /> and the <DeadlinesLink /> list those four weeks.
          </>
        )
      ) : null}
    </p>
  );
}
