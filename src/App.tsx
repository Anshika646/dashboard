import { useMemo, useState } from 'react';
import { Code2, Download, Menu, RotateCcw } from 'lucide-react';
import {
  buildAircraftPerformance,
  buildCabinDistribution,
  buildDelaySeries,
  buildHubSummary,
  buildMonthlyRevenueSeries,
  buildPassengerTrafficSeries,
  buildSatisfactionMatrix,
  buildSatisfactionSeries,
  buildTopRoutesSeries,
  computeKpis,
  createDefaultFilters,
  filterDatasets,
  flightsToCsv,
  generateAirlineDataset,
  FilterState,
} from './data/airlineData';
import { HeroBanner } from './components/HeroBanner';
import { KpiStrip } from './components/KpiStrip';
import { NavPage, Sidebar } from './components/Sidebar';
import {
  AircraftPerformanceChart,
  CabinDistributionChart,
  CustomerSatisfactionChart,
  DelayAnalysisChart,
  MonthlyRevenueChart,
  PassengerTrafficChart,
  TopRoutesChart,
} from './components/Charts';
import { PythonProjectView } from './components/PythonProjectView';

const FLEET_WING_IMAGE = '/src/assets/images/air_india_fleet_wing_1798225045419.jpg';

export default function App() {
  const dataset = useMemo(() => generateAirlineDataset(42), []);
  const [activePage, setActivePage] = useState<NavPage>('Executive Overview');
  const [filters, setFilters] = useState<FilterState>(() => createDefaultFilters());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { filteredFlights, filteredDelays, filteredSatisfaction } = useMemo(
    () => filterDatasets(dataset.flights, dataset.delays, dataset.satisfaction, filters),
    [dataset, filters]
  );

  const kpis = useMemo(() => computeKpis(filteredFlights), [filteredFlights]);
  const monthlyRevenue = useMemo(() => buildMonthlyRevenueSeries(filteredFlights), [filteredFlights]);
  const passengerTraffic = useMemo(() => buildPassengerTrafficSeries(filteredFlights), [filteredFlights]);
  const topRoutes = useMemo(
    () => buildTopRoutesSeries(filteredFlights, activePage === 'Routes & Fleet' ? 10 : 8),
    [filteredFlights, activePage]
  );
  const cabinDist = useMemo(() => buildCabinDistribution(filteredFlights), [filteredFlights]);
  const delaySeries = useMemo(() => buildDelaySeries(filteredDelays), [filteredDelays]);
  const aircraftPerf = useMemo(() => buildAircraftPerformance(filteredFlights), [filteredFlights]);
  const hubSummary = useMemo(() => buildHubSummary(filteredFlights), [filteredFlights]);
  const satSeries = useMemo(() => buildSatisfactionSeries(filteredSatisfaction), [filteredSatisfaction]);
  const satMatrix = useMemo(() => buildSatisfactionMatrix(filteredSatisfaction), [filteredSatisfaction]);

  const handleResetFilters = () => setFilters(createDefaultFilters());

  const handleExportCsv = () => {
    const csv = flightsToCsv(filteredFlights);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'air_india_filtered_analytics.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const yearsLabel =
    filters.years.length === 0 ? '2024 – 2026' : [...filters.years].sort().join(' · ');

  const isEmpty = activePage !== 'Python Project' && filteredFlights.length === 0;

  return (
    <div className="ai-canvas min-h-screen flex text-[#64152B]">
      <Sidebar
        activePage={activePage}
        onSelectPage={setActivePage}
        filters={filters}
        onChangeFilters={setFilters}
        onResetFilters={handleResetFilters}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <main className="flex-1 min-w-0 px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
        <div className="max-w-[1380px] mx-auto space-y-5">
          {/* Mobile top header bar */}
          <div className="flex lg:hidden items-center justify-between gap-4 pb-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation and filters"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl glass-card text-[13px] font-semibold text-[#64152B] cursor-pointer whitespace-nowrap"
            >
              <Menu className="w-4 h-4" />
              Menu &amp; Filters
            </button>
            <span className="font-display text-xl font-bold tracking-[0.12em] text-[#D71920] whitespace-nowrap">
              AIR INDIA
            </span>
          </div>

          <HeroBanner
            pageTitle={activePage}
            routeTypeLabel={filters.routeType}
            yearsLabel={yearsLabel}
            recordCount={filteredFlights.length}
          />

          {/* Compact executive toolbar below hero */}
          {activePage !== 'Python Project' && (
            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <p className="text-[12px] text-[#78716C]">
                Simulated operational dataset · Interactive preview mirroring{' '}
                <button
                  type="button"
                  onClick={() => setActivePage('Python Project')}
                  className="font-num font-semibold text-[#A30D2D] hover:text-[#D71920] underline underline-offset-2 cursor-pointer"
                >
                  python_streamlit_dashboard/app.py
                </button>
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setActivePage('Python Project')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12px] font-semibold text-[#64152B] bg-white/80 hover:bg-white border border-[#64152B]/15 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Python Code &amp; ZIP
                </button>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={filteredFlights.length === 0}
                  className="btn-brand inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[12px] font-semibold cursor-pointer whitespace-nowrap disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
              </div>
            </div>
          )}

          {activePage === 'Python Project' ? (
            <PythonProjectView />
          ) : isEmpty ? (
            <section className="glass-card rounded-2xl p-10 text-center space-y-4">
              <h2 className="text-lg font-bold text-[#64152B]">No Matching Flight Records</h2>
              <p className="text-[13px] text-[#78716C] max-w-md mx-auto">
                Your current filter combination (for example, Domestic routes with an international region) returned zero flights. Reset your filters to restore the full dataset.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn-brand inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset All Filters
              </button>
            </section>
          ) : (
            <>
              <KpiStrip kpis={kpis} />

              {activePage === 'Executive Overview' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 xl:grid-cols-[1.35fr_1fr] gap-5">
                    <MonthlyRevenueChart years={monthlyRevenue.years} data={monthlyRevenue.data} />
                    <CabinDistributionChart data={cabinDist} />
                  </div>
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                    <PassengerTrafficChart data={passengerTraffic} />
                    <TopRoutesChart data={topRoutes} />
                  </div>
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                    <DelayAnalysisChart data={delaySeries} />
                    <CustomerSatisfactionChart data={satSeries} />
                  </div>
                  <AircraftPerformanceChart data={aircraftPerf} />
                </div>
              )}

              {activePage === 'Revenue & Traffic' && (
                <div className="space-y-5">
                  <MonthlyRevenueChart years={monthlyRevenue.years} data={monthlyRevenue.data} />
                  <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_1fr] gap-5">
                    <PassengerTrafficChart data={passengerTraffic} />
                    <article className="glass-card rounded-2xl p-5 md:p-6 overflow-x-auto">
                      <h2 className="text-[15px] font-bold text-[#64152B]">Revenue by Cabin Class</h2>
                      <p className="text-[12px] text-[#78716C] mt-0.5 mb-4">Commercial contribution per cabin tier</p>
                      <table className="w-full text-[13px] border-collapse">
                        <thead>
                          <tr className="border-b border-[#64152B]/12 text-[11px] font-semibold text-[#78716C]">
                            <th className="text-left py-2.5 pr-3">Cabin</th>
                            <th className="text-right py-2.5 px-2">Passengers</th>
                            <th className="text-right py-2.5 px-2">Revenue</th>
                            <th className="text-right py-2.5 pl-2">Avg Fare</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#64152B]/8">
                          {cabinDist.map((row) => (
                            <tr key={row.cabin} className="hover:bg-[#F7F3F2]/70 transition-colors">
                              <td className="py-2.5 pr-3 font-medium text-[#64152B]">{row.cabin}</td>
                              <td className="py-2.5 px-2 text-right font-num text-[#78716C]">
                                {row.passengers.toLocaleString('en-IN')}
                              </td>
                              <td className="py-2.5 px-2 text-right font-num font-semibold text-[#64152B]">
                                ₹{row.revenueCr.toLocaleString('en-IN')} Cr
                              </td>
                              <td className="py-2.5 pl-2 text-right font-num text-[#78716C]">
                                ₹{row.avgFare.toLocaleString('en-IN')}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </article>
                  </div>
                </div>
              )}

              {activePage === 'Routes & Fleet' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                    <TopRoutesChart data={topRoutes} />
                    <AircraftPerformanceChart data={aircraftPerf} />
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.4fr] gap-5 items-stretch">
                    <div className="relative overflow-hidden rounded-2xl min-h-[240px] border border-white/70 shadow-[0_16px_32px_-20px_rgba(100,21,43,0.3)] bg-[#A30D2D]">
                      <img
                        src={FLEET_WING_IMAGE}
                        alt="Air India widebody wingtip over warm sunrise clouds"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#64152B]/80 via-[#64152B]/15 to-transparent"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                        <p className="font-display text-2xl font-semibold tracking-[0.04em]">Modern Fleet Network</p>
                        <p className="text-[12px] text-white/85 mt-1">
                          A350-900 · B787-9 · B787-8 · B777-300ER · A321neo · A320neo
                        </p>
                      </div>
                    </div>

                    <article className="glass-card rounded-2xl p-5 md:p-6 overflow-x-auto">
                      <h2 className="text-[15px] font-bold text-[#64152B]">Fleet Summary Table</h2>
                      <p className="text-[12px] text-[#78716C] mt-0.5 mb-4">Operational efficiency by aircraft family</p>
                      <table className="w-full text-[13px] border-collapse">
                        <thead>
                          <tr className="border-b border-[#64152B]/12 text-[11px] font-semibold text-[#78716C]">
                            <th className="text-left py-2.5 pr-3">Aircraft</th>
                            <th className="text-right py-2.5 px-2">Flights</th>
                            <th className="text-right py-2.5 px-2">Load Factor</th>
                            <th className="text-right py-2.5 px-2">OTP</th>
                            <th className="text-right py-2.5 pl-2">Fuel Index</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#64152B]/8">
                          {aircraftPerf.map((row) => (
                            <tr key={row.aircraft} className="hover:bg-[#F7F3F2]/70 transition-colors">
                              <td className="py-2.5 pr-3 font-num font-semibold text-[#64152B]">{row.aircraft}</td>
                              <td className="py-2.5 px-2 text-right font-num text-[#78716C]">
                                {row.flights.toLocaleString('en-IN')}
                              </td>
                              <td className="py-2.5 px-2 text-right font-num text-[#64152B]">{row.loadFactorPct}%</td>
                              <td className="py-2.5 px-2 text-right font-num text-[#A30D2D] font-semibold">{row.otpPct}%</td>
                              <td className="py-2.5 pl-2 text-right font-num text-[#78716C]">{row.fuelIndex}/100</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </article>
                  </div>
                </div>
              )}

              {activePage === 'Delays & OTP' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                    <DelayAnalysisChart data={delaySeries} />
                    <AircraftPerformanceChart data={aircraftPerf} />
                  </div>
                  <article className="glass-card rounded-2xl p-5 md:p-6 overflow-x-auto">
                    <h2 className="text-[15px] font-bold text-[#64152B]">Hub On-Time Performance Breakdown</h2>
                    <p className="text-[12px] text-[#78716C] mt-0.5 mb-4">
                      Delayed flight counts and average delay minutes by origin hub
                    </p>
                    <table className="w-full text-[13px] border-collapse">
                      <thead>
                        <tr className="border-b border-[#64152B]/12 text-[11px] font-semibold text-[#78716C]">
                          <th className="text-left py-2.5 pr-3">Origin Hub</th>
                          <th className="text-right py-2.5 px-2">Total Flights</th>
                          <th className="text-right py-2.5 px-2">Delayed</th>
                          <th className="text-right py-2.5 px-2">OTP</th>
                          <th className="text-right py-2.5 pl-2">Avg Delay</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#64152B]/8">
                        {hubSummary.map((row) => (
                          <tr key={row.hub} className="hover:bg-[#F7F3F2]/70 transition-colors">
                            <td className="py-2.5 pr-3 font-num font-semibold text-[#64152B]">{row.hub}</td>
                            <td className="py-2.5 px-2 text-right font-num text-[#78716C]">
                              {row.flights.toLocaleString('en-IN')}
                            </td>
                            <td className="py-2.5 px-2 text-right font-num text-[#A30D2D]">
                              {row.delayed.toLocaleString('en-IN')}
                            </td>
                            <td className="py-2.5 px-2 text-right font-num font-semibold text-[#64152B]">{row.otpPct}%</td>
                            <td className="py-2.5 pl-2 text-right font-num text-[#78716C]">{row.avgDelayMin} min</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </article>
                </div>
              )}

              {activePage === 'Customer Experience' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.15fr] gap-5">
                    <CabinDistributionChart data={cabinDist} />
                    <CustomerSatisfactionChart data={satSeries} />
                  </div>
                  <article className="glass-card rounded-2xl p-5 md:p-6 overflow-x-auto">
                    <h2 className="text-[15px] font-bold text-[#64152B]">Satisfaction Scorecard by Cabin</h2>
                    <p className="text-[12px] text-[#78716C] mt-0.5 mb-4">
                      Average ratings out of 5.0 across guest experience pillars
                    </p>
                    <table className="w-full text-[13px] border-collapse">
                      <thead>
                        <tr className="border-b border-[#64152B]/12 text-[11px] font-semibold text-[#78716C]">
                          <th className="text-left py-2.5 pr-3">Cabin Class</th>
                          {satMatrix.categories.map((cat) => (
                            <th key={cat} className="text-right py-2.5 px-2 whitespace-nowrap">
                              {cat}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#64152B]/8">
                        {satMatrix.rows.map((row) => (
                          <tr key={row.cabin} className="hover:bg-[#F7F3F2]/70 transition-colors">
                            <td className="py-2.5 pr-3 font-semibold text-[#64152B] whitespace-nowrap">{row.cabin}</td>
                            {satMatrix.categories.map((cat) => (
                              <td
                                key={cat}
                                className="py-2.5 px-2 text-right font-num text-[#64152B]"
                              >
                                {row.scores[cat]?.toFixed(2)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </article>
                </div>
              )}
            </>
          )}

          <footer className="pt-4 pb-2 border-t border-[#64152B]/10 text-center text-[12px] text-[#78716C]">
            Clearly labelled simulated operational data · Air India red-and-white executive analytics · Python Streamlit bundle included
          </footer>
        </div>
      </main>
    </div>
  );
}
