// Run with Node 22.18+ (node --test scripts/test-deadlines-2026-27.mjs).
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEADLINE_ROWS,
  deadlineRows,
  deadlinesPageDescription,
  deadlinesPageTitle,
  nextDeadline,
  unusualDeadlineNote,
} from '../lib/content/deadlines-2026-27.ts';

test('the next gameweek changes at the exact lock, not one millisecond later', () => {
  for (const [index, locked] of DEADLINE_ROWS.entries()) {
    const lock = Date.parse(locked.deadlineTime);
    const before = new Date(lock - 1);
    const at = new Date(lock);
    const after = new Date(lock + 1);
    const following = DEADLINE_ROWS[index + 1];

    assert.equal(nextDeadline(before)?.id, locked.id);
    for (const time of [at, after]) {
      const rows = deadlineRows(time);
      assert.equal(rows[index].status, 'Passed');
      assert.equal(nextDeadline(time)?.id, following?.id);
      assert.equal(rows.filter((row) => row.status === 'Next').length, following ? 1 : 0);
      if (following) {
        assert.equal(deadlinesPageTitle(time), `GW${following.id} FPL deadline: ${following.paired}, ${following.shortDate}`);
        assert.ok(deadlinesPageDescription(time).startsWith(`The next FPL deadline is Gameweek ${following.id}, ${following.dayAndDate}, ${following.paired}.`));
      } else {
        assert.equal(deadlinesPageTitle(time), 'FPL deadlines 2026/27');
        assert.match(deadlinesPageDescription(time), /^Every 2026\/27 gameweek deadline has passed\./);
      }
    }
  }
});

test('the note names the actual weekday and time, and only skips Friday evening', () => {
  assert.equal(unusualDeadlineNote(DEADLINE_ROWS[14]), 'Gameweek 15 has a Saturday deadline at 13:30 GMT (13:30 UTC).');
  assert.equal(unusualDeadlineNote(DEADLINE_ROWS[17]), 'Gameweek 18 has a Tuesday deadline at 18:00 GMT (18:00 UTC).');
  assert.equal(unusualDeadlineNote(DEADLINE_ROWS[18]), null);
  assert.equal(unusualDeadlineNote(DEADLINE_ROWS[36]), 'Gameweek 37 has a Sunday deadline at 13:30 BST (12:30 UTC).');
});
