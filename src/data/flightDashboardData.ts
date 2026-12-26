export type Timeframe = '7D' | '30D' | '1Y';
export type FlightCategoryKey = 'Domestic' | 'International' | 'Business';

export interface CategorySlice {
  key: FlightCategoryKey;
  pct: number;
  color: string;
  flights: number;
  bookings: string;
  passengers: string;
  revenue: string;
  onTimePct: number;
}

export interface KpiMetrics {
  totalFlights: number;
  activeInAir: number;
  flightsDelta: string;
  bookings: string;
  bookingsRaw: number;
  bookingsDelta: string;
  passengers: string;
  passengersDelta: string;
  revenue: string;
  revenueDelta: string;
  peakLabel: string;
  rating: number;
  intlGrowthPct: number;
}

export interface TrendSeries {
  labels: string[];
  values: number[];
  unitPrefix: string;
  unitSuffix: string;
  yMax: number;
  yStep: number;
}

export interface TimeframeBundle {
  kpis: KpiMetrics;
  categories: CategorySlice[];
  trend: TrendSeries;
}

export interface AutoInsight {
  kind: 'trend' | 'rating' | 'flight';
  text: string;
  highlight: string;
  after: string;
}

const BASE_DATA: Record<Timeframe, TimeframeBundle> = {
  '7D': {
    kpis: {
      totalFlights: 168,
      activeInAir: 58,
      flightsDelta: '+6%',
      bookings: '12.4K',
      bookingsRaw: 12410,
      bookingsDelta: '+9%',
      passengers: '842K',
      passengersDelta: '+7%',
      revenue: '₹8.4L',
      revenueDelta: '+11%',
      peakLabel: '₹8.4L',
      rating: 4.7,
      intlGrowthPct: 24,
    },
    categories: [
      { key: 'Domestic', pct: 64, color: '#D71920', flights: 108, bookings: '7.9K', passengers: '539K', revenue: '₹4.2L', onTimePct: 89.2 },
      { key: 'International', pct: 26, color: '#F2B8BE', flights: 43, bookings: '3.2K', passengers: '219K', revenue: '₹2.8L', onTimePct: 86.5 },
      { key: 'Business', pct: 10, color: '#F7ECE9', flights: 17, bookings: '1.3K', passengers: '84K', revenue: '₹1.4L', onTimePct: 92.4 },
    ],
    trend: {
      labels: ['Dec 20', 'Dec 21', 'Dec 22', 'Dec 23', 'Dec 24', 'Dec 25', 'Dec 26'],
      values: [5.4, 6.2, 5.9, 6.8, 7.3, 7.1, 8.4],
      unitPrefix: '₹',
      unitSuffix: 'L',
      yMax: 10,
      yStep: 2.5,
    },
  },
  '30D': {
    kpis: {
      totalFlights: 245,
      activeInAir: 112,
      flightsDelta: '+12%',
      bookings: '18.5K',
      bookingsRaw: 18520,
      bookingsDelta: '+8%',
      passengers: '1.2M',
      passengersDelta: '+10%',
      revenue: '₹12.5L',
      revenueDelta: '+15%',
      peakLabel: '₹12.5L',
      rating: 4.8,
      intlGrowthPct: 35,
    },
    categories: [
      { key: 'Domestic', pct: 60, color: '#D71920', flights: 147, bookings: '11.1K', passengers: '720K', revenue: '₹6.0L', onTimePct: 87.8 },
      { key: 'International', pct: 30, color: '#F2B8BE', flights: 73, bookings: '5.5K', passengers: '360K', revenue: '₹4.4L', onTimePct: 85.4 },
      { key: 'Business', pct: 10, color: '#F7ECE9', flights: 25, bookings: '1.9K', passengers: '120K', revenue: '₹2.1L', onTimePct: 91.6 },
    ],
    trend: {
      labels: ['Dec 1', 'Dec 4', 'Dec 7', 'Dec 10', 'Dec 13', 'Dec 16', 'Dec 19', 'Dec 22', 'Dec 24', 'Dec 26'],
      values: [5.8, 6.6, 5.7, 7.6, 9.4, 8.4, 10.1, 8.6, 10.9, 12.5],
      unitPrefix: '₹',
      unitSuffix: 'L',
      yMax: 15,
      yStep: 5,
    },
  },
  '1Y': {
    kpis: {
      totalFlights: 2890,
      activeInAir: 164,
      flightsDelta: '+18%',
      bookings: '214K',
      bookingsRaw: 214200,
      bookingsDelta: '+14%',
      passengers: '14.6M',
      passengersDelta: '+16%',
      revenue: '₹148L',
      revenueDelta: '+22%',
      peakLabel: '₹14.8L',
      rating: 4.8,
      intlGrowthPct: 42,
    },
    categories: [
      { key: 'Domestic', pct: 55, color: '#D71920', flights: 1590, bookings: '118K', passengers: '8.0M', revenue: '₹69.5L', onTimePct: 86.9 },
      { key: 'International', pct: 33, color: '#F2B8BE', flights: 954, bookings: '70.6K', passengers: '4.8M', revenue: '₹52.8L', onTimePct: 84.8 },
      { key: 'Business', pct: 12, color: '#F7ECE9', flights: 346, bookings: '25.4K', passengers: '1.8M', revenue: '₹25.7L', onTimePct: 90.9 },
    ],
    trend: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      values: [8.4, 8.0, 9.2, 10.1, 11.4, 10.8, 9.6, 10.2, 11.1, 12.6, 13.7, 14.8],
      unitPrefix: '₹',
      unitSuffix: 'L',
      yMax: 18,
      yStep: 6,
    },
  },
};

export const AVAILABLE_DATES = [
  { value: '2026-12-26', label: 'Dec 26, 2026', factor: 1.0 },
  { value: '2026-12-20', label: 'Dec 20, 2026', factor: 0.94 },
  { value: '2026-12-12', label: 'Dec 12, 2026', factor: 0.89 },
  { value: '2026-11-30', label: 'Nov 30, 2026', factor: 1.04 },
];

function formatCompactCount(n: number): string {
  if (n >= 100000) {
    return `${(n / 1000).toFixed(0)}K`;
  }
  if (n >= 1000) {
    return `${(n / 1000).toFixed(1)}K`;
  }
  return n.toLocaleString('en-IN');
}

export function getDashboardData(timeframe: Timeframe, dateValue: string): TimeframeBundle {
  const base = BASE_DATA[timeframe];
  const dateEntry = AVAILABLE_DATES.find((d) => d.value === dateValue) ?? AVAILABLE_DATES[0];
  const f = dateEntry.factor;

  if (f === 1.0) return base;

  const scaleVal = (v: number) => Number((v * f).toFixed(1));
  const scaledValues = base.trend.values.map(scaleVal);
  const lastVal = scaledValues[scaledValues.length - 1];
  const baseRevenueNum = parseFloat(base.kpis.revenue.replace(/[^0-9.]/g, '')) || lastVal;
  const scaledRevenue =
    timeframe === '1Y'
      ? `₹${Math.round(baseRevenueNum * f)}L`
      : `₹${(baseRevenueNum * f).toFixed(1)}L`;
  const scaledBookingsRaw = Math.round(base.kpis.bookingsRaw * f);

  return {
    kpis: {
      ...base.kpis,
      totalFlights: Math.round(base.kpis.totalFlights * f),
      activeInAir: Math.max(12, Math.round(base.kpis.activeInAir * f)),
      bookings: formatCompactCount(scaledBookingsRaw),
      bookingsRaw: scaledBookingsRaw,
      revenue: scaledRevenue,
      peakLabel: `₹${lastVal.toFixed(1)}L`,
    },
    categories: base.categories.map((cat) => ({
      ...cat,
      flights: Math.round(cat.flights * f),
    })),
    trend: {
      ...base.trend,
      values: scaledValues,
    },
  };
}

/**
 * Applies a deterministic, realistic live-feed micro-delta to a dashboard bundle
 * without mutating the original object or breaking the 100% category sum.
 */
export function applyLiveTick(
  bundle: TimeframeBundle,
  timeframe: Timeframe,
  tick: number
): TimeframeBundle {
  if (tick <= 0) return bundle;

  // Gentle sinusoidal oscillation keeps values realistic & lively over long sessions
  const wave = Math.sin(tick * 0.9);
  const flightIncrement = Math.floor(tick / 3) + (wave > 0.35 ? 1 : 0);
  const bookingIncrement = tick * 14 + Math.round((wave + 1) * 9);
  const inAirDelta = Math.round(Math.sin(tick * 1.1) * 5);
  const revenueDelta = Number(((tick % 8) * 0.08 + wave * 0.14).toFixed(1));
  const otpDelta = Number((Math.sin(tick * 0.65) * 0.4).toFixed(1));

  const baseValues = bundle.trend.values;
  const lastIdx = baseValues.length - 1;
  const nextLast = Math.max(
    1,
    Math.min(bundle.trend.yMax - 0.5, Number((baseValues[lastIdx] + revenueDelta).toFixed(1)))
  );
  const nextValues = baseValues.map((v, i) => (i === lastIdx ? nextLast : v));

  const baseRevNum = parseFloat(bundle.kpis.revenue.replace(/[^0-9.]/g, '')) || nextLast;
  const nextRev =
    timeframe === '1Y'
      ? `₹${Math.round(baseRevNum + Math.max(0, Math.floor(tick / 4)))}L`
      : `₹${nextLast.toFixed(1)}L`;

  const nextBookingsRaw = bundle.kpis.bookingsRaw + bookingIncrement;

  return {
    kpis: {
      ...bundle.kpis,
      totalFlights: bundle.kpis.totalFlights + flightIncrement,
      activeInAir: Math.max(12, bundle.kpis.activeInAir + inAirDelta),
      bookingsRaw: nextBookingsRaw,
      bookings: nextBookingsRaw.toLocaleString('en-IN'),
      revenue: nextRev,
      peakLabel: `₹${nextLast.toFixed(1)}L`,
    },
    categories: bundle.categories.map((cat, idx) => ({
      ...cat,
      flights: cat.flights + (idx === 0 ? flightIncrement : idx === 1 && tick % 4 === 0 ? 1 : 0),
      onTimePct: Number(Math.max(78, Math.min(98, cat.onTimePct + otpDelta * (idx === 2 ? 0.5 : 1))).toFixed(1)),
    })),
    trend: {
      ...bundle.trend,
      values: nextValues,
    },
  };
}

export function buildAutoInsights(bundle: TimeframeBundle, timeframe: Timeframe): AutoInsight[] {
  const topCat = [...bundle.categories].sort((a, b) => b.pct - a.pct)[0];
  const periodPhrase = timeframe === '7D' ? 'last week' : timeframe === '30D' ? 'last month' : 'last year';

  return [
    {
      kind: 'trend',
      text: `Bookings reached `,
      highlight: bundle.kpis.bookings,
      after: `, up ${bundle.kpis.bookingsDelta.replace('+', '')} vs ${periodPhrase}.`,
    },
    {
      kind: 'rating',
      text: `Customer rating reached `,
      highlight: bundle.kpis.rating.toFixed(1),
      after: ` with ${bundle.kpis.activeInAir} flights airborne now.`,
    },
    {
      kind: 'flight',
      text: `International travel grew by `,
      highlight: `${bundle.kpis.intlGrowthPct}%`,
      after: ` while ${topCat.key} leads at ${topCat.pct}%.`,
    },
  ];
}
