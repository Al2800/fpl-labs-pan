/**
 * 2026/27 FPL gameweek deadlines.
 * Checked on 3 December 2026 from
 * https://fantasy.premierleague.com/api/bootstrap-static/
 * (events[].id and events[].deadline_time).
 * Every stored deadline_time still matched the API that day.
 * Fixtures were checked the same day from
 * https://fantasy.premierleague.com/api/fixtures/.
 * This file stores those deadline_time values. Do not fetch the FPL API
 * at build or request time.
 *
 * Fixture check that day: 380 fixtures. Every fixture had an event id and a
 * kickoff_time, so none were unscheduled. Each gameweek from 1 to 38 had 10
 * fixtures and 20 clubs. Gameweeks 12 to 15 were not blanks or doubles.
 * For every gameweek, deadline_time was exactly 90 minutes before the earliest
 * kickoff_time. The earliest Gameweek 19 kickoff was 2027-01-01T20:00:00Z.
 *
 * UK labels use Europe/London. GMT is UTC+0. BST is one hour ahead of UTC.
 * Passed, Next and Later are not stored. The page works them out from the
 * current time, so Next moves on after a deadline without a new edit.
 */

export const DEADLINES_CHECKED_ON = '2026-12-03';
export const DEADLINES_CHECKED_ON_LABEL = '3 December 2026';
export const DEADLINE_OFFSET_MINUTES = 90;
export const GW19_FIRST_KICKOFF = '2027-01-01T20:00:00Z';

const gw19KickoffMs = Date.parse(GW19_FIRST_KICKOFF);
const gw19DeadlineMs = Date.parse('2027-01-01T18:30:00Z');
if (gw19KickoffMs - gw19DeadlineMs !== DEADLINE_OFFSET_MINUTES * 60 * 1000) {
  throw new Error('Gameweek 19 kickoff is not 90 minutes after the deadline');
}

export function utcClock(iso: string): string {
  const clock = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(iso));
  return `${clock} UTC`;
}

export const FIXTURE_CHECK = {
  totalFixtures: 380,
  unscheduledFixtures: 0,
  fixturesPerGameweek: 10,
  clubsPerGameweek: 20,
} as const;

if (FIXTURE_CHECK.unscheduledFixtures !== 0) {
  throw new Error('Fixture copy assumes no unscheduled fixtures');
}

if (utcClock(GW19_FIRST_KICKOFF) !== '20:00 UTC') {
  throw new Error(`Gameweek 19 kickoff label mismatch: ${utcClock(GW19_FIRST_KICKOFF)}`);
}

export const DEADLINES_GUIDE_PATH = '/guides/fpl-deadlines-2026-27';
export const DEADLINES_GUIDE_TITLE =
  'FPL deadlines 2026/27: every gameweek deadline in GMT and UTC';

export interface FplEventDeadline {
  id: number;
  /** Official deadline_time from bootstrap-static. */
  deadline_time: string;
}

/** A usual deadline is Friday at 17:00 or later on the UK clock. */
const FRIDAY_EVENING_MINUTES = 17 * 60;

export const DEADLINES_2026_27: readonly FplEventDeadline[] = [
  { id: 1, deadline_time: '2026-08-21T17:30:00Z' },
  { id: 2, deadline_time: '2026-08-28T17:30:00Z' },
  { id: 3, deadline_time: '2026-09-04T17:30:00Z' },
  { id: 4, deadline_time: '2026-09-12T12:30:00Z' },
  { id: 5, deadline_time: '2026-09-18T17:30:00Z' },
  { id: 6, deadline_time: '2026-10-10T10:00:00Z' },
  { id: 7, deadline_time: '2026-10-17T10:00:00Z' },
  { id: 8, deadline_time: '2026-10-23T17:30:00Z' },
  { id: 9, deadline_time: '2026-10-31T11:00:00Z' },
  { id: 10, deadline_time: '2026-11-06T18:30:00Z' },
  { id: 11, deadline_time: '2026-11-21T11:00:00Z' },
  { id: 12, deadline_time: '2026-11-27T18:30:00Z' },
  { id: 13, deadline_time: '2026-12-01T18:30:00Z' },
  { id: 14, deadline_time: '2026-12-05T11:00:00Z' },
  { id: 15, deadline_time: '2026-12-12T13:30:00Z' },
  { id: 16, deadline_time: '2026-12-19T11:00:00Z' },
  { id: 17, deadline_time: '2026-12-26T11:00:00Z' },
  { id: 18, deadline_time: '2026-12-29T18:00:00Z' },
  { id: 19, deadline_time: '2027-01-01T18:30:00Z' },
  { id: 20, deadline_time: '2027-01-05T18:00:00Z' },
  { id: 21, deadline_time: '2027-01-16T11:00:00Z' },
  { id: 22, deadline_time: '2027-01-23T13:30:00Z' },
  { id: 23, deadline_time: '2027-01-30T11:00:00Z' },
  { id: 24, deadline_time: '2027-02-06T13:30:00Z' },
  { id: 25, deadline_time: '2027-02-10T18:30:00Z' },
  { id: 26, deadline_time: '2027-02-20T13:30:00Z' },
  { id: 27, deadline_time: '2027-02-27T13:30:00Z' },
  { id: 28, deadline_time: '2027-03-03T18:30:00Z' },
  { id: 29, deadline_time: '2027-03-13T13:30:00Z' },
  { id: 30, deadline_time: '2027-03-20T13:30:00Z' },
  { id: 31, deadline_time: '2027-04-10T12:30:00Z' },
  { id: 32, deadline_time: '2027-04-17T12:30:00Z' },
  { id: 33, deadline_time: '2027-04-24T12:30:00Z' },
  { id: 34, deadline_time: '2027-05-01T12:30:00Z' },
  { id: 35, deadline_time: '2027-05-08T12:30:00Z' },
  { id: 36, deadline_time: '2027-05-15T12:30:00Z' },
  { id: 37, deadline_time: '2027-05-23T12:30:00Z' },
  { id: 38, deadline_time: '2027-05-30T13:30:00Z' },
];

export type DeadlineStatus = 'Passed' | 'Next' | 'Later';

export interface DeadlineFact {
  id: number;
  deadlineTime: string;
  dayAndDate: string;
  shortDate: string;
  ukTime: string;
  utcTime: string;
  paired: string;
}

export interface DeadlineRow extends DeadlineFact {
  status: DeadlineStatus;
}

function part(
  parts: Intl.DateTimeFormatPart[],
  type: Intl.DateTimeFormatPartTypes
): string {
  const value = parts.find((item) => item.type === type)?.value;
  if (!value) {
    throw new Error(`Missing ${type} in formatted deadline`);
  }
  return value;
}

function formatInstant(iso: string, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZoneName: 'short',
  }).formatToParts(new Date(iso));
  const hour = part(parts, 'hour').padStart(2, '0');
  const minute = part(parts, 'minute').padStart(2, '0');
  return {
    dayAndDate: `${part(parts, 'weekday')} ${part(parts, 'day')} ${part(parts, 'month')} ${part(parts, 'year')}`,
    clock: `${hour}:${minute}`,
    zone: part(parts, 'timeZoneName'),
  };
}

function clockMinutes(clock: string): number {
  const [hour, minute] = clock.split(':').map((value) => Number(value));
  return hour * 60 + minute;
}

function shortUkDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso));
}

function buildRows(): DeadlineFact[] {
  if (DEADLINES_2026_27.length !== 38) {
    throw new Error(`Expected 38 deadlines, found ${DEADLINES_2026_27.length}`);
  }

  const rows: DeadlineFact[] = DEADLINES_2026_27.map((event) => {
    const uk = formatInstant(event.deadline_time, 'Europe/London');
    const utc = formatInstant(event.deadline_time, 'UTC');
    if (uk.zone !== 'GMT' && uk.zone !== 'BST') {
      throw new Error(`Gameweek ${event.id} UK zone was ${uk.zone}`);
    }
    if (utc.zone !== 'UTC') {
      throw new Error(`Gameweek ${event.id} UTC zone was ${utc.zone}`);
    }
    if (uk.dayAndDate !== utc.dayAndDate) {
      throw new Error(`Gameweek ${event.id} UK and UTC dates differ`);
    }
    const gap = (clockMinutes(uk.clock) - clockMinutes(utc.clock) + 24 * 60) % (24 * 60);
    if (uk.zone === 'GMT' && gap !== 0) {
      throw new Error(`Gameweek ${event.id} GMT did not match UTC`);
    }
    if (uk.zone === 'BST' && gap !== 60) {
      throw new Error(`Gameweek ${event.id} BST was not one hour ahead of UTC`);
    }
    const ukTime = `${uk.clock} ${uk.zone}`;
    const utcTime = `${utc.clock} UTC`;
    return {
      id: event.id,
      deadlineTime: event.deadline_time,
      dayAndDate: uk.dayAndDate,
      shortDate: shortUkDate(event.deadline_time),
      ukTime,
      utcTime,
      paired: `${ukTime} (${utcTime})`,
    };
  });

  const gw19 = rows.find((row) => row.id === 19);
  if (
    !gw19 ||
    gw19.dayAndDate !== 'Friday 1 January 2027' ||
    gw19.paired !== '18:30 GMT (18:30 UTC)' ||
    gw19.deadlineTime !== '2027-01-01T18:30:00Z'
  ) {
    throw new Error('Gameweek 19 snapshot mismatch');
  }

  const ids = rows.map((row) => row.id);
  if (ids.some((id, index) => id !== index + 1)) {
    throw new Error('Deadline ids must run from 1 to 38');
  }
  return rows;
}

export const DEADLINE_ROWS: readonly DeadlineFact[] = buildRows();

export function deadlineRows(now: Date): DeadlineRow[] {
  const nowMs = now.getTime();
  if (Number.isNaN(nowMs)) {
    throw new Error('Invalid date for deadline status');
  }
  const rows: DeadlineRow[] = DEADLINE_ROWS.map((row) => ({
    ...row,
    status: Date.parse(row.deadlineTime) < nowMs ? 'Passed' : 'Later',
  }));
  const upcoming = rows.find((row) => row.status === 'Later');
  if (upcoming) upcoming.status = 'Next';
  return rows;
}

export function nextDeadline(now: Date): DeadlineRow | undefined {
  return deadlineRows(now).find((row) => row.status === 'Next');
}

function ukClockMinutes(ukTime: string): number {
  const clock = ukTime.split(' ')[0] ?? '';
  if (!/^\d{2}:\d{2}$/.test(clock)) {
    throw new Error(`UK time did not start with a clock: ${ukTime}`);
  }
  return clockMinutes(clock);
}

export function isFridayEvening(row: Pick<DeadlineFact, 'dayAndDate' | 'ukTime'>): boolean {
  return row.dayAndDate.startsWith('Friday ') && ukClockMinutes(row.ukTime) >= FRIDAY_EVENING_MINUTES;
}

export function earlyDeadlineNote(row: DeadlineFact): string | null {
  if (isFridayEvening(row)) return null;
  const weekday = row.dayAndDate.split(' ')[0];
  const comparison =
    ukClockMinutes(row.ukTime) < FRIDAY_EVENING_MINUTES
      ? 'earlier than the usual Friday evening'
      : 'not the usual Friday evening';
  return `Gameweek ${row.id} is a ${weekday} ${row.paired} deadline, ${comparison}.`;
}

export function deadlineZoneNote(row: DeadlineFact): string {
  if (row.ukTime.endsWith(' GMT')) {
    return 'The UK is on GMT for this deadline, so GMT and UTC show the same clock time.';
  }
  if (row.ukTime.endsWith(' BST')) {
    return 'The UK is on BST for this deadline, so the UK clock is one hour ahead of UTC.';
  }
  throw new Error(`Unknown UK zone in ${row.ukTime}`);
}

export const DEADLINES_META_DESCRIPTION =
  'Every 2026/27 gameweek deadline is listed in GMT or BST and in UTC.';

export function deadlinesPageTitle(now: Date): string {
  const next = nextDeadline(now);
  if (!next) return 'FPL deadlines 2026/27';
  return `GW${next.id} FPL deadline: ${next.paired}, ${next.shortDate}`;
}

export function deadlinesPageDescription(now: Date): string {
  const next = nextDeadline(now);
  if (!next) {
    return `Every 2026/27 gameweek deadline has passed. ${DEADLINES_META_DESCRIPTION}`;
  }
  return `The next FPL deadline is Gameweek ${next.id}, ${next.dayAndDate}, ${next.paired}. ${DEADLINES_META_DESCRIPTION}`;
}
