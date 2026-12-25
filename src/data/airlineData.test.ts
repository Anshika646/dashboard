import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeKpis,
  createDefaultFilters,
  filterDatasets,
  generateAirlineDataset,
  buildTopRoutesSeries,
  buildMonthlyRevenueSeries,
} from './airlineData';

test('dataset generation is deterministic and populated', () => {
  const a = generateAirlineDataset(42);
  const b = generateAirlineDataset(42);
  assert.ok(a.flights.length > 500);
  assert.ok(a.delays.length > 100);
  assert.ok(a.satisfaction.length > 50);
  assert.deepEqual(a.flights[0], b.flights[0]);
});

test('KPI calculation deduplicates route-month flights across cabin classes', () => {
  const { flights } = generateAirlineDataset(42);
  const singleRouteMonth = flights.filter((f) => f.year === 2025 && f.monthNum === 1 && f.route === 'DEL–LHR');
  assert.ok(singleRouteMonth.length === 4, 'International route should have 4 cabin records');

  const kpis = computeKpis(singleRouteMonth);
  assert.equal(kpis.totalFlights, singleRouteMonth[0].flights);
  const expectedPax = singleRouteMonth.reduce((sum, r) => sum + r.passengers, 0);
  const expectedRev = singleRouteMonth.reduce((sum, r) => sum + r.revenueInr, 0);
  assert.equal(kpis.totalPassengers, expectedPax);
  assert.ok(Math.abs(kpis.avgTicketPrice - expectedRev / expectedPax) < 0.01);
});

test('impossible filter combination returns empty dataset and zero KPIs cleanly', () => {
  const { flights, delays, satisfaction } = generateAirlineDataset(42);
  const filters = createDefaultFilters();
  filters.routeType = 'Domestic';
  filters.regions = ['North America'];

  const { filteredFlights } = filterDatasets(flights, delays, satisfaction, filters);
  assert.equal(filteredFlights.length, 0);

  const kpis = computeKpis(filteredFlights);
  assert.equal(kpis.totalFlights, 0);
  assert.equal(kpis.totalRevenueCr, 0);
  assert.equal(kpis.csatScore, 0);
});

test('filtering by International increases average ticket price vs Domestic', () => {
  const { flights, delays, satisfaction } = generateAirlineDataset(42);
  const dom = filterDatasets(flights, delays, satisfaction, { ...createDefaultFilters(), routeType: 'Domestic' });
  const intl = filterDatasets(flights, delays, satisfaction, { ...createDefaultFilters(), routeType: 'International' });
  assert.ok(computeKpis(intl.filteredFlights).avgTicketPrice > computeKpis(dom.filteredFlights).avgTicketPrice * 3);
});

test('chart builders produce sorted non-empty series', () => {
  const { flights } = generateAirlineDataset(42);
  const routes = buildTopRoutesSeries(flights, 5);
  assert.equal(routes.length, 5);
  assert.ok(routes[0].revenueCr >= routes[1].revenueCr);

  const monthly = buildMonthlyRevenueSeries(flights);
  assert.equal(monthly.data.length, 12);
  assert.deepEqual(monthly.years, [2024, 2025, 2026]);
});
