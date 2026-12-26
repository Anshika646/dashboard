import test from 'node:test';
import assert from 'node:assert/strict';
import { applyLiveTick, buildAutoInsights, getDashboardData } from './flightDashboardData';

test('category percentages always sum to 100% across all timeframes', () => {
  for (const tf of ['7D', '30D', '1Y'] as const) {
    const bundle = getDashboardData(tf, '2026-12-26');
    const sum = bundle.categories.reduce((acc, c) => acc + c.pct, 0);
    assert.equal(sum, 100, `Expected 100% for ${tf}`);
  }
});

test('date selector scales total flights and trend endpoint cleanly', () => {
  const dec26 = getDashboardData('30D', '2026-12-26');
  const dec12 = getDashboardData('30D', '2026-12-12');
  assert.ok(dec12.kpis.totalFlights < dec26.kpis.totalFlights);
  assert.equal(dec12.trend.values.length, dec26.trend.values.length);
  assert.ok(dec12.trend.values[dec12.trend.values.length - 1] < dec26.trend.values[dec26.trend.values.length - 1]);
});

test('buildAutoInsights returns 3 populated dynamic insights', () => {
  const bundle = getDashboardData('30D', '2026-12-26');
  const insights = buildAutoInsights(bundle, '30D');
  assert.equal(insights.length, 3);
  assert.equal(insights[1].highlight, '4.8');
  assert.ok(insights[2].highlight.includes('35%'));
});

test('applyLiveTick updates live metrics without mutating base bundle or breaking 100% total', () => {
  const base = getDashboardData('30D', '2026-12-26');
  const originalFlights = base.kpis.totalFlights;
  const originalBookings = base.kpis.bookingsRaw;
  const next = applyLiveTick(base, '30D', 3);

  assert.equal(base.kpis.totalFlights, originalFlights);
  assert.equal(base.kpis.bookingsRaw, originalBookings);
  assert.ok(next.kpis.totalFlights > base.kpis.totalFlights);
  assert.ok(next.kpis.bookingsRaw > base.kpis.bookingsRaw);
  assert.ok(next.kpis.activeInAir >= 12);
  assert.equal(
    next.categories.reduce((acc, c) => acc + c.pct, 0),
    100
  );
  assert.equal(next.trend.values.length, base.trend.values.length);
  assert.equal(applyLiveTick(base, '30D', 0), base);
});
