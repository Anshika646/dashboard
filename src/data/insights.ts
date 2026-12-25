import {
  FlightRecord,
  buildCabinDistribution,
  buildMonthlyRevenueSeries,
  deduplicateRouteMonth,
} from './airlineData';

export interface KeyInsight {
  index: string;
  title: string;
  detail: string;
}

/**
 * Automatically derives 3 concise executive insights from the active dataset.
 */
export function generateKeyInsights(flights: FlightRecord[]): KeyInsight[] {
  if (flights.length === 0) {
    return [
      { index: '01', title: 'No Active Data', detail: 'Select a year to inspect performance insights.' },
    ];
  }

  // 1. Peak Revenue Month
  const monthly = buildMonthlyRevenueSeries(flights);
  let peakMonth = 'Jan';
  let peakValue = -1;
  for (const row of monthly.data) {
    const sum = monthly.years.reduce((acc, yr) => acc + Number(row[String(yr)] ?? 0), 0);
    if (sum > peakValue) {
      peakValue = sum;
      peakMonth = String(row.month);
    }
  }

  // 2. Revenue Growth (earliest year vs latest year, or top cabin share for single year)
  const cabins = buildCabinDistribution(flights);
  const totalPax = cabins.reduce((acc, c) => acc + c.passengers, 0);
  const topCabin = cabins[0];
  const topCabinShare = totalPax > 0 && topCabin ? ((topCabin.passengers / totalPax) * 100).toFixed(1) : '0.0';

  const years = Array.from(new Set(flights.map((f) => f.year))).sort();
  let thirdInsight: KeyInsight;
  if (years.length >= 2) {
    const firstYr = years[0];
    const lastYr = years[years.length - 1];
    const firstRev = flights.filter((f) => f.year === firstYr).reduce((s, r) => s + r.revenueInr, 0);
    const lastRev = flights.filter((f) => f.year === lastYr).reduce((s, r) => s + r.revenueInr, 0);
    const growthPct = firstRev > 0 ? ((lastRev - firstRev) / firstRev) * 100 : 0;
    thirdInsight = {
      index: '02',
      title: `${growthPct >= 0 ? '+' : ''}${growthPct.toFixed(1)}% Revenue Trajectory`,
      detail: `Annual revenue moved from ₹${Math.round(firstRev / 1e7).toLocaleString('en-IN')} Cr in ${firstYr} to ₹${Math.round(lastRev / 1e7).toLocaleString('en-IN')} Cr in ${lastYr}.`,
    };
  } else {
    thirdInsight = {
      index: '02',
      title: `${topCabin?.cabin ?? 'Economy'} Leads Volume`,
      detail: `${topCabin?.cabin ?? 'Economy'} accounts for ${topCabinShare}% of all guests and ₹${Math.round(topCabin?.revenueCr ?? 0).toLocaleString('en-IN')} Cr in revenue.`,
    };
  }

  // 3. Highest On-Time Aircraft
  const routeMonths = deduplicateRouteMonth(flights);
  const byAircraft = new Map<string, { sum: number; count: number }>();
  for (const r of routeMonths) {
    const cur = byAircraft.get(r.aircraft) ?? { sum: 0, count: 0 };
    cur.sum += r.otpPct;
    cur.count += 1;
    byAircraft.set(r.aircraft, cur);
  }
  let bestAircraft = 'A350-900';
  let bestOtp = -1;
  for (const [aircraft, stat] of byAircraft.entries()) {
    const avg = stat.sum / stat.count;
    if (avg > bestOtp) {
      bestOtp = avg;
      bestAircraft = aircraft;
    }
  }

  return [
    {
      index: '01',
      title: `${peakMonth} Peak Season`,
      detail: `${peakMonth} generated the highest cumulative revenue at ₹${Math.round(peakValue).toLocaleString('en-IN')} Cr across scheduled routes.`,
    },
    thirdInsight,
    {
      index: '03',
      title: `${bestAircraft} Tops Punctuality`,
      detail: `Delivered the strongest fleet on-time arrival rate at ${bestOtp.toFixed(1)}% within 15 minutes of schedule.`,
    },
  ];
}
