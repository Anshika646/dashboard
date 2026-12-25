import test from 'node:test';
import assert from 'node:assert/strict';
import { generateAirlineDataset } from './airlineData';
import { generateKeyInsights } from './insights';

test('generateKeyInsights returns 3 non-empty computed insights', () => {
  const { flights } = generateAirlineDataset(42);
  const insights = generateKeyInsights(flights);
  assert.equal(insights.length, 3);
  assert.equal(insights[0].index, '01');
  assert.ok(insights[0].detail.includes('Cr'));
  assert.ok(insights[1].title.includes('Revenue Trajectory'));
  assert.ok(insights[2].detail.includes('%'));
});

test('generateKeyInsights adapts cleanly for a single-year slice', () => {
  const { flights } = generateAirlineDataset(42);
  const only2026 = flights.filter((f) => f.year === 2026);
  const insights = generateKeyInsights(only2026);
  assert.equal(insights.length, 3);
  assert.ok(insights[1].title.includes('Leads Volume'));
});
