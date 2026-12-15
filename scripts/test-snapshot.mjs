// Run with Node 22.18+: node --test scripts/test-snapshot.mjs
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { snapshotResponse } from '../lib/snapshot.ts';

test('scoring changes the HTTP validator but preserves the plan proof and JSON format', async () => {
  const hash = 'sha256:example-frozen-plan';
  const pending = { captain: 'Same player', points: null };
  const scored = { ...pending, points: 52 };
  const tags = [];
  for (const data of [pending, scored]) {
    const response = snapshotResponse(data, hash);
    assert.equal(response.headers.get('x-snapshot-hash'), hash);
    const body = await response.text();
    assert.equal(body, JSON.stringify(data, null, 2));
    const etag = response.headers.get('etag');
    assert.equal(etag, `"sha256:${createHash('sha256').update(body).digest('hex')}"`);
    tags.push(etag);
  }
  assert.notEqual(...tags);
});
