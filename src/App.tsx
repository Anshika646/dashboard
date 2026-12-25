import { useMemo, useState } from 'react';
import { Calendar, Plane, User } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ALL_YEARS,
  buildCabinDistribution,
  buildMonthlyRevenueSeries,
  buildPassengerTrafficSeries,
  computeKpis,
  createDefaultFilters,
  filterDatasets,
  formatInrCrores,
  generateAirlineDataset,
} from './data/airlineData';
import { generateKeyInsights } from './data/insights';
import { FlyingPlane } from './components/FlyingPlane';
import { GlassDonutChart } from './components/GlassDonutChart';

type TrendMetric = 'Revenue' | 'Passengers';

export default function App() {
  const dataset = useMemo(() => generateAirlineDataset(42), []);
  const [selectedYear, setSelectedYear] = useState<'All' | number>('All');
  const [trendMetric, setTrendMetric] = useState<TrendMetric>('Revenue');
  const [profileOpen, setProfileOpen] = useState(false);

  const filters = useMemo(() => {
    const base = createDefaultFilters();
    base.years = selectedYear === 'All' ? [...ALL_YEARS] : [selectedYear];
    return base;
  }, [selectedYear]);

  const { filteredFlights } = useMemo(
    () => filterDatasets(dataset.flights, dataset.delays, dataset.satisfaction, filters),
    [dataset, filters]
  );

  const kpis = useMemo(() => computeKpis(filteredFlights), [filteredFlights]);
  const monthlyRevenue = useMemo(() => buildMonthlyRevenueSeries(filteredFlights), [filteredFlights]);
  const passengerTraffic = useMemo(() => buildPassengerTrafficSeries(filteredFlights), [filteredFlights]);
  const cabinDist = useMemo(() => buildCabinDistribution(filteredFlights), [filteredFlights]);
  const insights = useMemo(() => generateKeyInsights(filteredFlights), [filteredFlights]);

  const combinedTrend = useMemo(() => {
    return monthlyRevenue.data.map((row, idx) => {
      const totalRev = monthlyRevenue.years.reduce((sum, yr) => sum + Number(row[String(yr)] ?? 0), 0);
      const paxRow = passengerTraffic[idx];
      const totalPaxK = paxRow ? paxRow.Domestic + paxRow.International : 0;
      return {
        month: String(row.month),
        revenueCr: Number(totalRev.toFixed(1)),
        passengersK: Number(totalPaxK.toFixed(1)),
      };
    });
  }, [monthlyRevenue, passengerTraffic]);

  const formattedDate = useMemo(() => {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date('2026-12-25T12:00:00'));
  }, []);

  const kpiCards = [
    {
      label: 'Total Revenue',
      value: formatInrCrores(kpis.totalRevenueCr),
      note: `Avg ticket ₹${Math.round(kpis.avgTicketPrice).toLocaleString('en-IN')}`,
    },
    {
      label: 'Total Passengers',
      value: `${(kpis.totalPassengers / 1e6).toFixed(2)}M`,
      note: `${kpis.totalFlights.toLocaleString('en-IN')} flights operated`,
    },
    {
      label: 'On-Time Performance',
      value: `${kpis.otpPct.toFixed(1)}%`,
      note: `Load factor ${kpis.loadFactorPct.toFixed(1)}%`,
    },
    {
      label: 'Customer Satisfaction',
      value: `${kpis.csatScore.toFixed(2)} / 5`,
      note: 'Weighted guest rating',
    },
  ];

  return (
    <div className="glass-canvas min-h-screen flex flex-col text-[#64152B]">
      {/* Drifting ambient light orbs refracting softly through glass cards */}
      <div aria-hidden="true" className="ambient-orb orb-primary" />
      <div aria-hidden="true" className="ambient-orb orb-secondary" />
      <div aria-hidden="true" className="ambient-orb orb-center" />

      {/* Subtle decorative flying airplane gliding across the upper sky */}
      <FlyingPlane />

      <div className="relative flex-1 flex flex-col w-full max-w-[1360px] mx-auto px-5 sm:px-8 py-5 md:py-6 gap-5">
        {/* 1. Top Bar: Title, Date & Profile Icon */}
        <header className="relative z-40 glass-surface rounded-2xl px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#D71920] to-[#A30D2D] text-white shadow-[0_8px_18px_-8px_rgba(163,13,45,0.6)] shrink-0">
              <Plane className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h1 className="font-display text-[24px] sm:text-[26px] font-bold tracking-[0.12em] text-[#D71920] leading-none truncate">
                AIR INDIA
              </h1>
              <p className="text-[11.5px] font-medium text-[#78716C] mt-0.5 truncate">
                Executive Aviation Overview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 relative">
            <div className="hidden sm:flex items-center gap-2 text-[12.5px] font-medium text-[#64152B]">
              <Calendar className="w-3.5 h-3.5 text-[#A30D2D]" />
              <span className="font-num">{formattedDate}</span>
            </div>

            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              aria-label="Open executive profile"
              aria-expanded={profileOpen}
              className="w-9 h-9 rounded-full bg-white/80 border border-[#64152B]/15 flex items-center justify-center text-[#64152B] hover:border-[#D71920]/40 hover:bg-white transition-all cursor-pointer shadow-sm"
            >
              <User className="w-4 h-4" />
            </button>

            {profileOpen && (
              <div
                role="dialog"
                aria-label="Executive profile details"
                className="absolute right-0 top-12 w-56 bg-white/95 backdrop-blur-xl border border-[#64152B]/15 rounded-2xl p-4 z-50 shadow-[0_18px_40px_-14px_rgba(100,21,43,0.28)]"
              >
                <p className="text-[13px] font-bold text-[#64152B]">Anshika Trikha</p>
                <p className="text-[11.5px] text-[#78716C] mt-0.5">Aviation Analytics Lead</p>
                <div className="mt-3 pt-2.5 border-t border-[#64152B]/10 text-[11px] text-[#78716C]">
                  Simulated sample dataset · {selectedYear === 'All' ? '2024–2026' : selectedYear}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* 2. Four Frosted Glass KPI Cards */}
        <section
          aria-label="Key Performance Indicators"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {kpiCards.map((card) => (
            <article
              key={card.label}
              className="glass-surface glass-hover rounded-[22px] p-5 sm:p-6 flex flex-col justify-between min-h-[128px]"
            >
              <p className="text-[12.5px] font-semibold text-[#78716C]">{card.label}</p>
              <p className="font-num text-[28px] font-semibold text-[#64152B] leading-tight tracking-tight mt-2">
                {card.value}
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                <span aria-hidden="true" className="accent-line h-[3px] w-7 rounded-full shrink-0" />
                <p className="text-[11.5px] text-[#78716C] truncate">{card.note}</p>
              </div>
            </article>
          ))}
        </section>

        {/* 3 & 4. Main Trend Chart + Interactive Circular Donut Chart */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.58fr_1fr] gap-5 flex-1">
          {/* Main Trend Chart */}
          <article className="glass-surface rounded-[26px] p-6 flex flex-col min-h-[340px]">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
              <div>
                <h2 className="text-[16px] font-bold text-[#64152B]">
                  {trendMetric === 'Revenue' ? 'Monthly Revenue Trend' : 'Monthly Passenger Trend'}
                </h2>
                <p className="text-[12px] text-[#78716C] mt-0.5">
                  {trendMetric === 'Revenue'
                    ? 'Gross passenger revenue in ₹ Crores'
                    : 'Scheduled passenger volume in thousands'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Trend metric"
                  className="inline-flex p-1 rounded-xl bg-white/60 border border-[#64152B]/10"
                >
                  {(['Revenue', 'Passengers'] as TrendMetric[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setTrendMetric(m)}
                      aria-pressed={trendMetric === m}
                      className={`px-3 py-1 rounded-lg text-[11.5px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        trendMetric === m
                          ? 'bg-[#D71920] text-white shadow-sm'
                          : 'text-[#64152B] hover:bg-white/70'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>

                <div
                  role="group"
                  aria-label="Filter year"
                  className="inline-flex p-1 rounded-xl bg-white/60 border border-[#64152B]/10"
                >
                  {(['All', 2025, 2026] as const).map((yr) => (
                    <button
                      key={String(yr)}
                      type="button"
                      onClick={() => setSelectedYear(yr)}
                      aria-pressed={selectedYear === yr}
                      className={`font-num px-2.5 py-1 rounded-lg text-[11.5px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        selectedYear === yr
                          ? 'bg-[#A30D2D] text-white shadow-sm'
                          : 'text-[#64152B] hover:bg-white/70'
                      }`}
                    >
                      {yr === 'All' ? 'All' : yr}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1 min-h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={combinedTrend} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="glassRedArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D71920" stopOpacity={0.26} />
                      <stop offset="95%" stopColor="#A30D2D" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(100,21,43,0.08)" strokeDasharray="4 4" vertical={false} />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: '#78716C', fontSize: 11.5 }}
                    axisLine={{ stroke: 'rgba(100,21,43,0.10)' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#78716C', fontSize: 11.5 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => (trendMetric === 'Revenue' ? `₹${v}` : `${v}k`)}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (!active || !payload?.length) return null;
                      const val = Number(payload[0].value);
                      return (
                        <div className="rounded-xl bg-white/95 backdrop-blur-md border border-[#A30D2D]/20 shadow-lg px-3.5 py-2.5 text-[12px]">
                          <p className="font-bold text-[#64152B]">{label}</p>
                          <p className="font-num text-[#D71920] font-semibold mt-0.5">
                            {trendMetric === 'Revenue'
                              ? `₹${val.toLocaleString('en-IN')} Cr`
                              : `${val.toLocaleString('en-IN')}k passengers`}
                          </p>
                        </div>
                      );
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey={trendMetric === 'Revenue' ? 'revenueCr' : 'passengersK'}
                    stroke="#D71920"
                    strokeWidth={2.8}
                    fill="url(#glassRedArea)"
                    activeDot={{ r: 6, fill: '#D71920', stroke: '#FFFFFF', strokeWidth: 2.5 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </article>

          {/* Interactive Circular Donut Chart */}
          <article className="glass-surface rounded-[26px] p-6 flex flex-col min-h-[340px]">
            <div className="mb-3">
              <h2 className="text-[16px] font-bold text-[#64152B]">Cabin Distribution</h2>
              <p className="text-[12px] text-[#78716C] mt-0.5">
                Interactive share across passenger classes
              </p>
            </div>
            <div className="flex-1">
              <GlassDonutChart data={cabinDist} />
            </div>
          </article>
        </section>

        {/* 6. Compact Automatically Generated Insights Section */}
        <section
          aria-label="Key insights"
          className="glass-surface rounded-[24px] px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-[#64152B]/10"
        >
          {insights.map((item) => (
            <div key={item.index} className="pt-4 first:pt-0 md:pt-0 md:pl-6 md:first:pl-0">
              <div className="flex items-baseline gap-2.5">
                <span className="font-num text-[11px] font-semibold text-[#D71920]">
                  {item.index}
                </span>
                <h3 className="text-[13.5px] font-bold text-[#64152B]">{item.title}</h3>
              </div>
              <p className="text-[12px] text-[#78716C] leading-relaxed mt-1.5">
                {item.detail}
              </p>
            </div>
          ))}
        </section>

        <footer className="text-center text-[11px] text-[#78716C] pb-1">
          Simulated sample aviation data · Air India executive glassmorphism view
        </footer>
      </div>
    </div>
  );
}
