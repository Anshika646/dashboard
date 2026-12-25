export type RouteType = 'Domestic' | 'International';
export type CabinClass = 'Economy' | 'Premium Economy' | 'Business' | 'First Class';

export interface FlightRecord {
  date: string;
  year: number;
  monthNum: number;
  month: string;
  route: string;
  originHub: string;
  destination: string;
  region: string;
  routeType: RouteType;
  aircraft: string;
  cabinClass: CabinClass;
  distanceKm: number;
  flights: number;
  passengers: number;
  revenueInr: number;
  avgTicketPrice: number;
  loadFactorPct: number;
  otpPct: number;
  delayedFlights: number;
  avgDelayMin: number;
  fuelEfficiencyIdx: number;
  csatScore: number;
}

export interface DelayRecord {
  year: number;
  monthNum: number;
  month: string;
  originHub: string;
  region: string;
  routeType: RouteType;
  aircraft: string;
  delayCause: string;
  incidents: number;
  avgDelayMin: number;
}

export interface SatisfactionRecord {
  aircraft: string;
  cabinClass: CabinClass;
  category: string;
  score: number;
}

export interface FilterState {
  years: number[];
  routeType: 'All' | RouteType;
  regions: string[];
  cabins: CabinClass[];
  aircraftTypes: string[];
}

export interface KpiSummary {
  totalFlights: number;
  totalPassengers: number;
  totalRevenueCr: number;
  avgTicketPrice: number;
  otpPct: number;
  csatScore: number;
  loadFactorPct: number;
}

export const ALL_YEARS = [2024, 2025, 2026];
export const ALL_CABINS: CabinClass[] = ['Economy', 'Premium Economy', 'Business', 'First Class'];
export const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const ROUTES_CATALOG = [
  { route: 'DEL–BOM', origin: 'DEL', dest: 'BOM', region: 'Domestic', routeType: 'Domestic' as RouteType, distanceKm: 1148, baseFare: 7200, aircraft: 'A321neo' },
  { route: 'DEL–BLR', origin: 'DEL', dest: 'BLR', region: 'Domestic', routeType: 'Domestic' as RouteType, distanceKm: 1740, baseFare: 8400, aircraft: 'A320neo' },
  { route: 'BOM–BLR', origin: 'BOM', dest: 'BLR', region: 'Domestic', routeType: 'Domestic' as RouteType, distanceKm: 842, baseFare: 6100, aircraft: 'A320neo' },
  { route: 'DEL–MAA', origin: 'DEL', dest: 'MAA', region: 'Domestic', routeType: 'Domestic' as RouteType, distanceKm: 1760, baseFare: 8600, aircraft: 'A321neo' },
  { route: 'DEL–CCU', origin: 'DEL', dest: 'CCU', region: 'Domestic', routeType: 'Domestic' as RouteType, distanceKm: 1305, baseFare: 7500, aircraft: 'A320neo' },
  { route: 'BOM–HYD', origin: 'BOM', dest: 'HYD', region: 'Domestic', routeType: 'Domestic' as RouteType, distanceKm: 620, baseFare: 5400, aircraft: 'A320neo' },
  { route: 'DEL–LHR', origin: 'DEL', dest: 'LHR', region: 'Europe', routeType: 'International' as RouteType, distanceKm: 6720, baseFare: 68500, aircraft: 'A350-900' },
  { route: 'BOM–LHR', origin: 'BOM', dest: 'LHR', region: 'Europe', routeType: 'International' as RouteType, distanceKm: 7200, baseFare: 71000, aircraft: 'B787-8' },
  { route: 'DEL–JFK', origin: 'DEL', dest: 'JFK', region: 'North America', routeType: 'International' as RouteType, distanceKm: 11760, baseFare: 98000, aircraft: 'A350-900' },
  { route: 'BOM–EWR', origin: 'BOM', dest: 'EWR', region: 'North America', routeType: 'International' as RouteType, distanceKm: 12540, baseFare: 102000, aircraft: 'B777-300ER' },
  { route: 'DEL–SFO', origin: 'DEL', dest: 'SFO', region: 'North America', routeType: 'International' as RouteType, distanceKm: 12370, baseFare: 108500, aircraft: 'B777-300ER' },
  { route: 'DEL–DXB', origin: 'DEL', dest: 'DXB', region: 'Middle East', routeType: 'International' as RouteType, distanceKm: 2200, baseFare: 24500, aircraft: 'B787-8' },
  { route: 'BOM–DXB', origin: 'BOM', dest: 'DXB', region: 'Middle East', routeType: 'International' as RouteType, distanceKm: 1930, baseFare: 22800, aircraft: 'A321neo' },
  { route: 'DEL–SIN', origin: 'DEL', dest: 'SIN', region: 'Asia-Pacific', routeType: 'International' as RouteType, distanceKm: 4150, baseFare: 34000, aircraft: 'B787-9' },
  { route: 'BLR–SIN', origin: 'BLR', dest: 'SIN', region: 'Asia-Pacific', routeType: 'International' as RouteType, distanceKm: 3170, baseFare: 29500, aircraft: 'A321neo' },
  { route: 'DEL–FRA', origin: 'DEL', dest: 'FRA', region: 'Europe', routeType: 'International' as RouteType, distanceKm: 6120, baseFare: 62000, aircraft: 'B787-9' },
];

const CABIN_SHARES: Record<CabinClass, [number, number]> = {
  Economy: [0.71, 1.0],
  'Premium Economy': [0.14, 1.65],
  Business: [0.12, 3.85],
  'First Class': [0.03, 6.4],
};

const CABIN_CSAT_BONUS: Record<CabinClass, number> = {
  Economy: -0.18,
  'Premium Economy': 0.1,
  Business: 0.38,
  'First Class': 0.56,
};

const DELAY_CAUSES = [
  'Air Traffic Control',
  'Weather & Visibility',
  'Technical Maintenance',
  'Crew & Turnaround',
  'Late Incoming Aircraft',
];

const AIRCRAFT_SPECS: Record<string, { capacity: number; otpBias: number; csatBias: number; fuelEfficiency: number }> = {
  'A350-900': { capacity: 316, otpBias: 4.2, csatBias: 0.35, fuelEfficiency: 94 },
  'B787-9': { capacity: 296, otpBias: 2.8, csatBias: 0.25, fuelEfficiency: 91 },
  'B787-8': { capacity: 256, otpBias: 1.2, csatBias: 0.1, fuelEfficiency: 86 },
  'B777-300ER': { capacity: 342, otpBias: -1.4, csatBias: 0.05, fuelEfficiency: 78 },
  A321neo: { capacity: 210, otpBias: 2.4, csatBias: 0.12, fuelEfficiency: 92 },
  A320neo: { capacity: 164, otpBias: 1.8, csatBias: 0.02, fuelEfficiency: 89 },
};

const SATISFACTION_CATEGORIES = [
  { name: 'Cabin Comfort', base: 4.18 },
  { name: 'In-Flight Dining', base: 4.35 },
  { name: 'Crew Hospitality', base: 4.48 },
  { name: 'On-Time Arrival', base: 4.02 },
  { name: 'Digital Booking', base: 4.24 },
  { name: 'Entertainment (IFE)', base: 3.96 },
];

export const ALL_REGIONS = Array.from(new Set(ROUTES_CATALOG.map((r) => r.region))).sort();
export const ALL_AIRCRAFT = Object.keys(AIRCRAFT_SPECS).sort();

// Deterministic PRNG (Mulberry32) so simulated numbers are identical on every reload
function createRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function uniform(rng: () => number, min: number, max: number): number {
  return min + rng() * (max - min);
}

function normal(rng: () => number, mean: number, std: number): number {
  const u1 = Math.max(rng(), 1e-7);
  const u2 = rng();
  const z = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  return mean + z * std;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function generateAirlineDataset(seed = 42): {
  flights: FlightRecord[];
  delays: DelayRecord[];
  satisfaction: SatisfactionRecord[];
} {
  const rng = createRng(seed);
  const seasonality = [0.94, 0.9, 0.97, 1.01, 1.09, 1.06, 0.95, 0.96, 0.98, 1.08, 1.13, 1.16];

  const flights: FlightRecord[] = [];
  const delays: DelayRecord[] = [];

  for (const year of ALL_YEARS) {
    const yearGrowth = 1 + (year - 2024) * 0.11;
    const fareInflation = 1 + (year - 2024) * 0.045;
    const otpImprovement = (year - 2024) * 2.1;

    for (let monthNum = 1; monthNum <= 12; monthNum++) {
      const season = seasonality[monthNum - 1];
      const month = MONTH_NAMES[monthNum - 1];
      const date = `${year}-${String(monthNum).padStart(2, '0')}-01`;

      for (const r of ROUTES_CATALOG) {
        const specs = AIRCRAFT_SPECS[r.aircraft];
        const baseFlights = r.routeType === 'Domestic' ? 120 : 34;
        const totalFlights = Math.max(12, Math.round(baseFlights * season * yearGrowth * uniform(rng, 0.94, 1.06)));

        const loadFactor = clamp(0.76 + (season - 1.0) * 0.45 + normal(rng, 0.03, 0.025), 0.68, 0.95);
        const totalPax = Math.round(totalFlights * specs.capacity * loadFactor);

        const monsoonPenalty = (monthNum === 7 || monthNum === 8) && r.routeType === 'Domestic' ? 5.2 : 0;
        const fogPenalty = (monthNum === 12 || monthNum === 1) && r.origin === 'DEL' ? 4.6 : 0;
        const otpPct = clamp(
          81.5 + specs.otpBias + otpImprovement - monsoonPenalty - fogPenalty + normal(rng, 0, 2.2),
          64.0,
          96.0
        );
        const delayedFlights = Math.round(totalFlights * (1 - otpPct / 100));
        const avgDelayMin = clamp(18.0 + monsoonPenalty * 2.4 + fogPenalty * 2.0 + normal(rng, 0, 4.5), 11.0, 56.0);

        for (const cabin of ALL_CABINS) {
          if (r.routeType === 'Domestic' && cabin === 'First Class') continue;

          const [baseShare, fareMult] = CABIN_SHARES[cabin];
          const adjShare = r.routeType === 'Domestic' && cabin === 'Economy' ? baseShare + 0.03 : baseShare;
          const passengers = Math.max(1, Math.round(totalPax * adjShare));
          const avgTicketPrice = Math.round(
            r.baseFare * fareMult * fareInflation * (0.94 + season * 0.08) * uniform(rng, 0.95, 1.05)
          );
          const revenueInr = passengers * avgTicketPrice;

          const csatScore = clamp(
            4.05 + specs.csatBias + CABIN_CSAT_BONUS[cabin] + (year - 2024) * 0.09 + (otpPct - 80) * 0.012 + normal(rng, 0, 0.08),
            3.1,
            5.0
          );

          flights.push({
            date,
            year,
            monthNum,
            month,
            route: r.route,
            originHub: r.origin,
            destination: r.dest,
            region: r.region,
            routeType: r.routeType,
            aircraft: r.aircraft,
            cabinClass: cabin,
            distanceKm: r.distanceKm,
            flights: totalFlights,
            passengers,
            revenueInr,
            avgTicketPrice,
            loadFactorPct: Number((loadFactor * 100).toFixed(1)),
            otpPct: Number(otpPct.toFixed(1)),
            delayedFlights,
            avgDelayMin: Number(avgDelayMin.toFixed(1)),
            fuelEfficiencyIdx: specs.fuelEfficiency,
            csatScore: Number(csatScore.toFixed(2)),
          });
        }

        const weights = [0.27, monsoonPenalty + fogPenalty > 0 ? 0.24 : 0.15, 0.16, 0.19, 0.23];
        const wSum = weights.reduce((a, b) => a + b, 0);
        let remaining = Math.max(1, delayedFlights);
        DELAY_CAUSES.forEach((cause, idx) => {
          const isLast = idx === DELAY_CAUSES.length - 1;
          const count = isLast
            ? Math.max(0, remaining)
            : Math.min(remaining, Math.max(0, Math.round((Math.max(1, delayedFlights) * weights[idx]) / wSum * uniform(rng, 0.88, 1.12))));
          remaining -= count;
          if (count > 0) {
            delays.push({
              year,
              monthNum,
              month,
              originHub: r.origin,
              region: r.region,
              routeType: r.routeType,
              aircraft: r.aircraft,
              delayCause: cause,
              incidents: count,
              avgDelayMin: Number((avgDelayMin * uniform(rng, 0.82, 1.24)).toFixed(1)),
            });
          }
        });
      }
    }
  }

  const satisfaction: SatisfactionRecord[] = [];
  for (const [aircraft, specs] of Object.entries(AIRCRAFT_SPECS)) {
    for (const cabin of ALL_CABINS) {
      const cabinBonus =
        cabin === 'Economy' ? -0.22 : cabin === 'Premium Economy' ? 0.1 : cabin === 'Business' ? 0.36 : 0.54;
      for (const cat of SATISFACTION_CATEGORIES) {
        const score = clamp(cat.base + specs.csatBias + cabinBonus + normal(rng, 0, 0.06), 3.1, 5.0);
        satisfaction.push({
          aircraft,
          cabinClass: cabin,
          category: cat.name,
          score: Number(score.toFixed(2)),
        });
      }
    }
  }

  return { flights, delays, satisfaction };
}

export function createDefaultFilters(): FilterState {
  return {
    years: [...ALL_YEARS],
    routeType: 'All',
    regions: [...ALL_REGIONS],
    cabins: [...ALL_CABINS],
    aircraftTypes: [...ALL_AIRCRAFT],
  };
}

export function filterDatasets(
  flights: FlightRecord[],
  delays: DelayRecord[],
  satisfaction: SatisfactionRecord[],
  filters: FilterState
) {
  const yearSet = new Set(filters.years);
  const regionSet = new Set(filters.regions);
  const cabinSet = new Set(filters.cabins);
  const aircraftSet = new Set(filters.aircraftTypes);

  const filteredFlights = flights.filter((f) => {
    if (filters.years.length > 0 && !yearSet.has(f.year)) return false;
    if (filters.routeType !== 'All' && f.routeType !== filters.routeType) return false;
    if (filters.regions.length > 0 && !regionSet.has(f.region)) return false;
    if (filters.cabins.length > 0 && !cabinSet.has(f.cabinClass)) return false;
    if (filters.aircraftTypes.length > 0 && !aircraftSet.has(f.aircraft)) return false;
    return true;
  });

  const filteredDelays = delays.filter((d) => {
    if (filters.years.length > 0 && !yearSet.has(d.year)) return false;
    if (filters.routeType !== 'All' && d.routeType !== filters.routeType) return false;
    if (filters.regions.length > 0 && !regionSet.has(d.region)) return false;
    if (filters.aircraftTypes.length > 0 && !aircraftSet.has(d.aircraft)) return false;
    return true;
  });

  const filteredSatisfaction = satisfaction.filter((s) => {
    if (filters.cabins.length > 0 && !cabinSet.has(s.cabinClass)) return false;
    if (filters.aircraftTypes.length > 0 && !aircraftSet.has(s.aircraft)) return false;
    return true;
  });

  return { filteredFlights, filteredDelays, filteredSatisfaction };
}

export function deduplicateRouteMonth(flights: FlightRecord[]): FlightRecord[] {
  const seen = new Set<string>();
  const out: FlightRecord[] = [];
  for (const f of flights) {
    const key = `${f.year}-${f.monthNum}-${f.route}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(f);
    }
  }
  return out;
}

export function computeKpis(flights: FlightRecord[]): KpiSummary {
  if (flights.length === 0) {
    return {
      totalFlights: 0,
      totalPassengers: 0,
      totalRevenueCr: 0,
      avgTicketPrice: 0,
      otpPct: 0,
      csatScore: 0,
      loadFactorPct: 0,
    };
  }

  const routeMonths = deduplicateRouteMonth(flights);
  const totalFlights = routeMonths.reduce((acc, r) => acc + r.flights, 0);
  const otpPct = routeMonths.reduce((acc, r) => acc + r.otpPct, 0) / routeMonths.length;
  const loadFactorPct = routeMonths.reduce((acc, r) => acc + r.loadFactorPct, 0) / routeMonths.length;

  let totalPassengers = 0;
  let totalRevenueInr = 0;
  let weightedCsatSum = 0;
  for (const f of flights) {
    totalPassengers += f.passengers;
    totalRevenueInr += f.revenueInr;
    weightedCsatSum += f.csatScore * f.passengers;
  }

  return {
    totalFlights,
    totalPassengers,
    totalRevenueCr: totalRevenueInr / 1e7,
    avgTicketPrice: totalPassengers > 0 ? totalRevenueInr / totalPassengers : 0,
    otpPct,
    csatScore: totalPassengers > 0 ? weightedCsatSum / totalPassengers : 0,
    loadFactorPct,
  };
}

export function formatInrCrores(valueCr: number): string {
  return `₹${Math.round(valueCr).toLocaleString('en-IN')} Cr`;
}

export function buildMonthlyRevenueSeries(flights: FlightRecord[]) {
  const years = Array.from(new Set(flights.map((f) => f.year))).sort();
  const buckets = new Map<number, Record<string, number | string>>();
  MONTH_NAMES.forEach((m, i) => {
    const row: Record<string, number | string> = { month: m, monthNum: i + 1 };
    years.forEach((y) => {
      row[String(y)] = 0;
    });
    buckets.set(i + 1, row);
  });

  for (const f of flights) {
    const row = buckets.get(f.monthNum);
    if (row) {
      row[String(f.year)] = Number(row[String(f.year)] ?? 0) + f.revenueInr / 1e7;
    }
  }

  const data = Array.from(buckets.values()).map((r) => {
    const rounded: Record<string, number | string> = { month: r.month };
    years.forEach((y) => {
      rounded[String(y)] = Number(Number(r[String(y)]).toFixed(1));
    });
    return rounded;
  });

  return { years, data };
}

export function buildPassengerTrafficSeries(flights: FlightRecord[]) {
  const map = new Map<number, { month: string; Domestic: number; International: number }>();
  MONTH_NAMES.forEach((m, i) => {
    map.set(i + 1, { month: m, Domestic: 0, International: 0 });
  });
  for (const f of flights) {
    const row = map.get(f.monthNum);
    if (row) {
      row[f.routeType] += f.passengers / 1000;
    }
  }
  return Array.from(map.values()).map((r) => ({
    month: r.month,
    Domestic: Number(r.Domestic.toFixed(1)),
    International: Number(r.International.toFixed(1)),
  }));
}

export function buildTopRoutesSeries(flights: FlightRecord[], topN = 8) {
  const map = new Map<string, { route: string; routeType: RouteType; revenueCr: number; passengers: number }>();
  for (const f of flights) {
    const cur = map.get(f.route) ?? { route: f.route, routeType: f.routeType, revenueCr: 0, passengers: 0 };
    cur.revenueCr += f.revenueInr / 1e7;
    cur.passengers += f.passengers;
    map.set(f.route, cur);
  }
  return Array.from(map.values())
    .sort((a, b) => b.revenueCr - a.revenueCr)
    .slice(0, topN)
    .map((r) => ({
      ...r,
      revenueCr: Number(r.revenueCr.toFixed(1)),
    }));
}

export function buildCabinDistribution(flights: FlightRecord[]) {
  const map = new Map<CabinClass, { cabin: CabinClass; passengers: number; revenueCr: number; avgFareSum: number; count: number; csatSum: number }>();
  for (const f of flights) {
    const cur = map.get(f.cabinClass) ?? {
      cabin: f.cabinClass,
      passengers: 0,
      revenueCr: 0,
      avgFareSum: 0,
      count: 0,
      csatSum: 0,
    };
    cur.passengers += f.passengers;
    cur.revenueCr += f.revenueInr / 1e7;
    cur.avgFareSum += f.avgTicketPrice;
    cur.csatSum += f.csatScore;
    cur.count += 1;
    map.set(f.cabinClass, cur);
  }
  return Array.from(map.values())
    .sort((a, b) => b.passengers - a.passengers)
    .map((r) => ({
      cabin: r.cabin,
      passengers: r.passengers,
      revenueCr: Number(r.revenueCr.toFixed(1)),
      avgFare: Math.round(r.avgFareSum / Math.max(1, r.count)),
      csat: Number((r.csatSum / Math.max(1, r.count)).toFixed(2)),
    }));
}

export function buildDelaySeries(delays: DelayRecord[]) {
  const map = new Map<string, number>();
  for (const d of delays) {
    map.set(d.delayCause, (map.get(d.delayCause) ?? 0) + d.incidents);
  }
  return Array.from(map.entries())
    .map(([cause, incidents]) => ({ cause, incidents }))
    .sort((a, b) => b.incidents - a.incidents);
}

export function buildAircraftPerformance(flights: FlightRecord[]) {
  const routeMonths = deduplicateRouteMonth(flights);
  const map = new Map<string, { aircraft: string; otpSum: number; lfSum: number; fuelSum: number; flights: number; count: number }>();
  for (const r of routeMonths) {
    const cur = map.get(r.aircraft) ?? { aircraft: r.aircraft, otpSum: 0, lfSum: 0, fuelSum: 0, flights: 0, count: 0 };
    cur.otpSum += r.otpPct;
    cur.lfSum += r.loadFactorPct;
    cur.fuelSum += r.fuelEfficiencyIdx;
    cur.flights += r.flights;
    cur.count += 1;
    map.set(r.aircraft, cur);
  }
  return Array.from(map.values())
    .map((r) => ({
      aircraft: r.aircraft,
      otpPct: Number((r.otpSum / Math.max(1, r.count)).toFixed(1)),
      loadFactorPct: Number((r.lfSum / Math.max(1, r.count)).toFixed(1)),
      fuelIndex: Math.round(r.fuelSum / Math.max(1, r.count)),
      flights: r.flights,
    }))
    .sort((a, b) => b.flights - a.flights);
}

export function buildHubSummary(flights: FlightRecord[]) {
  const routeMonths = deduplicateRouteMonth(flights);
  const map = new Map<string, { hub: string; flights: number; delayed: number; otpSum: number; delaySum: number; count: number }>();
  for (const r of routeMonths) {
    const cur = map.get(r.originHub) ?? { hub: r.originHub, flights: 0, delayed: 0, otpSum: 0, delaySum: 0, count: 0 };
    cur.flights += r.flights;
    cur.delayed += r.delayedFlights;
    cur.otpSum += r.otpPct;
    cur.delaySum += r.avgDelayMin;
    cur.count += 1;
    map.set(r.originHub, cur);
  }
  return Array.from(map.values())
    .map((r) => ({
      hub: r.hub,
      flights: r.flights,
      delayed: r.delayed,
      otpPct: Number((r.otpSum / Math.max(1, r.count)).toFixed(1)),
      avgDelayMin: Number((r.delaySum / Math.max(1, r.count)).toFixed(1)),
    }))
    .sort((a, b) => b.otpPct - a.otpPct);
}

export function buildSatisfactionSeries(satisfaction: SatisfactionRecord[]) {
  const map = new Map<string, { category: string; sum: number; count: number }>();
  for (const s of satisfaction) {
    const cur = map.get(s.category) ?? { category: s.category, sum: 0, count: 0 };
    cur.sum += s.score;
    cur.count += 1;
    map.set(s.category, cur);
  }
  return Array.from(map.values())
    .map((r) => ({
      category: r.category,
      score: Number((r.sum / Math.max(1, r.count)).toFixed(2)),
    }))
    .sort((a, b) => b.score - a.score);
}

export function buildSatisfactionMatrix(satisfaction: SatisfactionRecord[]) {
  const categories = SATISFACTION_CATEGORIES.map((c) => c.name);
  const cabins = Array.from(new Set(satisfaction.map((s) => s.cabinClass)));
  const rows = cabins.map((cabin) => {
    const scores: Record<string, number> = {};
    categories.forEach((cat) => {
      const subset = satisfaction.filter((s) => s.cabinClass === cabin && s.category === cat);
      scores[cat] = subset.length > 0 ? Number((subset.reduce((a, b) => a + b.score, 0) / subset.length).toFixed(2)) : 0;
    });
    return { cabin, scores };
  });
  return { categories, rows };
}

export function flightsToCsv(flights: FlightRecord[]): string {
  const headers = [
    'date',
    'year',
    'month',
    'route',
    'origin_hub',
    'destination',
    'region',
    'route_type',
    'aircraft',
    'cabin_class',
    'distance_km',
    'flights',
    'passengers',
    'revenue_inr',
    'avg_ticket_price',
    'load_factor_pct',
    'otp_pct',
    'delayed_flights',
    'avg_delay_min',
    'csat_score',
  ];
  const lines = [headers.join(',')];
  for (const f of flights) {
    lines.push(
      [
        f.date,
        f.year,
        f.month,
        f.route,
        f.originHub,
        f.destination,
        f.region,
        f.routeType,
        f.aircraft,
        f.cabinClass,
        f.distanceKm,
        f.flights,
        f.passengers,
        f.revenueInr,
        f.avgTicketPrice,
        f.loadFactorPct,
        f.otpPct,
        f.delayedFlights,
        f.avgDelayMin,
        f.csatScore,
      ].join(',')
    );
  }
  return lines.join('\n');
}
