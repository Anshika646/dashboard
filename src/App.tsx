import { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  Calendar,
  ChevronDown,
  IndianRupee,
  Lightbulb,
  Menu,
  Pause,
  Plane,
  Play,
  Star,
  TrendingUp,
  User,
  Users,
} from 'lucide-react';
import {
  AVAILABLE_DATES,
  FlightCategoryKey,
  Timeframe,
  applyLiveTick,
  buildAutoInsights,
  getDashboardData,
} from './data/flightDashboardData';
import { MiniSidebar, SidebarTab } from './components/MiniSidebar';
import { KpiCard } from './components/KpiCard';
import { CategoryDonutCard } from './components/CategoryDonutCard';
import { TravelTrendCard } from './components/TravelTrendCard';

const SUNRISE_SKY = '/src/assets/images/air_india_sunrise_sky_1798227848820.jpg';
const AIRPLANE_CUTOUT = '/src/assets/images/air_india_jet_transparent.png';

function formatClock(date: Date): string {
  return date.toLocaleTimeString('en-IN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function App() {
  const [activeTab, setActiveTab] = useState<SidebarTab>('Home');
  const [timeframe, setTimeframe] = useState<Timeframe>('30D');
  const [selectedDate, setSelectedDate] = useState<string>(AVAILABLE_DATES[0].value);
  const [selectedCategory, setSelectedCategory] = useState<FlightCategoryKey | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [isLive, setIsLive] = useState(true);
  const [liveTick, setLiveTick] = useState(0);
  const [lastUpdated, setLastUpdated] = useState<string>(() => formatClock(new Date()));

  useEffect(() => {
    if (!isLive) return;
    const timer = window.setInterval(() => {
      setLiveTick((prev) => prev + 1);
      setLastUpdated(formatClock(new Date()));
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isLive]);

  const baseBundle = useMemo(
    () => getDashboardData(timeframe, selectedDate),
    [timeframe, selectedDate]
  );

  const bundle = useMemo(
    () => applyLiveTick(baseBundle, timeframe, liveTick),
    [baseBundle, timeframe, liveTick]
  );

  const insights = useMemo(
    () => buildAutoInsights(bundle, timeframe),
    [bundle, timeframe]
  );

  const greetingMap: Record<SidebarTab, { title: string; subtitle: string }> = {
    Home: { title: 'Good Morning!', subtitle: "Here's your live flight dashboard for today" },
    Flights: { title: 'Flight Operations', subtitle: 'Live airborne count, departures, and category mix' },
    Bookings: { title: 'Booking Pulse', subtitle: 'Real-time reservation velocity and demand share' },
    Analytics: { title: 'Flight Analytics', subtitle: 'Interactive category ring, trend curve, and insights' },
    Customers: { title: 'Guest Experience', subtitle: 'Live passenger volume and satisfaction overview' },
    Settings: { title: 'Dashboard Preferences', subtitle: 'Toggle live updates, timeframe, or date above' },
  };

  const heading = greetingMap[activeTab];

  return (
    <div
      data-live={isLive ? 'true' : 'false'}
      className="relative min-h-screen w-full overflow-x-clip bg-[#FBF6F3] text-[#220A10]"
    >
      {/* Full-bleed sunrise ivory & blush cloud sky giving depth behind translucent glass */}
      <img
        src={SUNRISE_SKY}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center z-0 scale-[1.02]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-br from-white/35 via-[#F9DFDC]/20 to-[#EBA8AE]/35 z-0"
      />
      {/* Soft warm radial glow behind the main big circle to highlight glass refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-[22%] top-[34%] w-[520px] h-[520px] rounded-full bg-[#D71920]/10 blur-[90px] z-0"
      />

      {/* Subtle distant horizon mini-plane gliding smoothly across the sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block fixed top-[66px] left-0 z-[2] ai-distant-plane"
      >
        <Plane className="w-4 h-4 text-[#B30D24]/60" />
      </div>

      {/* Main dashboard shell framed cleanly in one single desktop screen */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-3.5 py-3.5 sm:px-5 sm:py-4 lg:h-screen lg:min-h-[780px] flex gap-4">
        {/* Minimal rounded left glass sidebar */}
        <MiniSidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        {/* Right workspace canvas */}
        <main className="relative flex-1 min-w-0 flex flex-col justify-between gap-3.5">
          {/* Realistic widebody Air India-inspired aircraft ascending gracefully across the open upper sky */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -top-2 right-[24%] lg:right-[28%] xl:right-[31%] w-[310px] xl:w-[375px] z-[1] select-none ai-hero-jet"
          >
            <img
              src={AIRPLANE_CUTOUT}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-auto drop-shadow-[0_22px_28px_rgba(130,32,48,0.20)]"
            />
          </div>

          {/* 1. Greeting Header + Live Toggle + Date Selector + Profile Icon */}
          <header className="relative z-40 flex flex-wrap items-start justify-between gap-3 pt-1 pb-1.5 md:pt-1.5 md:pb-3">
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden mt-1 p-2 rounded-xl ai-glass-card text-[#220A10] cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-[28px] sm:text-[34px] font-bold text-[#220A10] leading-[1.08] tracking-tight">
                  {heading.title}
                </h1>
                <p className="text-[13px] font-medium text-[#4D3239] mt-1 flex flex-wrap items-center gap-x-2">
                  <span>{heading.subtitle}</span>
                  <span aria-hidden="true" className="hidden sm:inline text-[#A30D2D]/50">·</span>
                  <span
                    data-testid="live-clock"
                    className="font-num text-[12px] font-semibold text-[#6E3540]"
                  >
                    Updated {lastUpdated}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0 relative">
              {/* Interactive Live / Pause feed toggle */}
              <button
                type="button"
                onClick={() => setIsLive((prev) => !prev)}
                aria-pressed={isLive}
                aria-label={isLive ? 'Pause live updates' : 'Resume live updates'}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-all cursor-pointer whitespace-nowrap border backdrop-blur-xl ${
                  isLive
                    ? 'bg-[#D71920]/90 text-white border-white/40 shadow-[0_10px_22px_-10px_rgba(179,13,36,0.75)] hover:bg-[#B30D24]'
                    : 'ai-glass-card text-[#4D3239] border-white/80 hover:bg-white/75'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    isLive ? 'bg-white ai-live-dot' : 'bg-[#8A6D73]'
                  }`}
                />
                <span>{isLive ? 'Live' : 'Paused'}</span>
                {isLive ? (
                  <Pause className="w-3 h-3 opacity-85" />
                ) : (
                  <Play className="w-3 h-3 opacity-85" />
                )}
              </button>

              {/* Functional Date Selector pill */}
              <div className="relative flex items-center ai-glass-card rounded-full px-3.5 py-2 gap-2">
                <Calendar className="w-4 h-4 text-[#4D3239] shrink-0" />
                <select
                  aria-label="Select dashboard date"
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    setLiveTick(0);
                    setLastUpdated(formatClock(new Date()));
                  }}
                  className="appearance-none bg-transparent pr-5 text-[12.5px] font-semibold text-[#220A10] cursor-pointer focus:outline-none"
                >
                  {AVAILABLE_DATES.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none w-3.5 h-3.5 text-[#4D3239] absolute right-3" />
              </div>

              {/* Profile Icon button */}
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                aria-label="Open profile"
                aria-expanded={profileOpen}
                className="w-10 h-10 rounded-full ai-glass-card flex items-center justify-center text-[#220A10] hover:bg-white/80 transition-colors cursor-pointer"
              >
                <User className="w-4 h-4" />
              </button>

              {profileOpen && (
                <div
                  role="dialog"
                  aria-label="Profile details"
                  className="absolute right-0 top-12 w-56 rounded-2xl bg-white/92 backdrop-blur-xl border border-[#D71920]/15 shadow-[0_18px_40px_-14px_rgba(100,21,43,0.28)] p-4 z-50"
                >
                  <p className="text-[13px] font-bold text-[#220A10]">Anshika Trikha</p>
                  <p className="text-[11.5px] text-[#5A3F45] mt-0.5">Flight Operations Analyst</p>
                  <div className="mt-3 pt-2.5 border-t border-[#64152B]/10 text-[11px] text-[#5A3F45]">
                    Simulated live feed · {timeframe} view
                  </div>
                </div>
              )}
            </div>
          </header>

          {/* 2. Top 4 Luminous Frosted Glass KPI Cards */}
          <section
            aria-label="Key Flight Metrics"
            className="relative z-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5"
          >
            <KpiCard
              label="Total Flights"
              value={bundle.kpis.totalFlights.toLocaleString('en-IN')}
              delta={bundle.kpis.flightsDelta}
              icon={Plane}
              sparkPath="M0 24 Q 40 28, 82 18 T 165 20 T 220 12"
              tickKey={liveTick}
            />
            <KpiCard
              label="Bookings"
              value={bundle.kpis.bookings}
              delta={bundle.kpis.bookingsDelta}
              icon={Briefcase}
              sparkPath="M0 25 Q 48 16, 98 22 T 178 14 T 220 18"
              tickKey={liveTick}
            />
            <KpiCard
              label="Passengers"
              value={bundle.kpis.passengers}
              delta={bundle.kpis.passengersDelta}
              icon={Users}
              sparkPath="M0 26 Q 55 24, 110 17 T 185 21 T 220 10"
            />
            <KpiCard
              label="Revenue"
              value={bundle.kpis.revenue}
              delta={bundle.kpis.revenueDelta}
              icon={IndianRupee}
              sparkPath="M0 24 Q 44 26, 92 20 T 170 15 T 220 9"
              tickKey={liveTick}
            />
          </section>

          {/* 3. Main Stage: BIG CIRCLE Glass Centerpiece + Live Travel Trend Chart */}
          <section className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.22fr_0.96fr] gap-4 flex-1 min-h-0">
            <CategoryDonutCard
              categories={bundle.categories}
              activeInAir={bundle.kpis.activeInAir}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
            <TravelTrendCard
              trend={bundle.trend}
              timeframe={timeframe}
              peakLabel={bundle.kpis.peakLabel}
              onChangeTimeframe={(tf) => {
                setTimeframe(tf);
                setLiveTick(0);
                setLastUpdated(formatClock(new Date()));
              }}
            />
          </section>

          {/* 4. Bottom Automatic Insights Bar + subtle Air India script signature */}
          <section className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="ai-glass-card rounded-[22px] px-5 py-3 flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-5 h-5 rounded-full bg-[#D71920]/16 flex items-center justify-center">
                  <Lightbulb className="w-3.5 h-3.5 text-[#D71920]" />
                </span>
                <h2 className="text-[13.5px] font-bold text-[#220A10]">Live Insights</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5 md:divide-x divide-[#822030]/14">
                {insights.map((ins) => {
                  const Icon =
                    ins.kind === 'trend'
                      ? TrendingUp
                      : ins.kind === 'rating'
                      ? Star
                      : Plane;
                  return (
                    <div
                      key={ins.kind}
                      className="flex items-center gap-2.5 md:pl-5 md:first:pl-0"
                    >
                      <Icon className="w-4 h-4 text-[#D71920] shrink-0 fill-[#D71920]/15" />
                      <p className="text-[12.5px] leading-snug text-[#42282F]">
                        {ins.text}
                        <strong className="font-bold text-[#220A10]">{ins.highlight}</strong>
                        {ins.after}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              aria-hidden="true"
              className="hidden xl:flex flex-col items-end justify-end pr-2 select-none shrink-0"
            >
              <span className="font-script italic text-[36px] font-bold text-[#A30D2D]/82 leading-none tracking-tight">
                Air India
              </span>
              <span className="text-[10px] font-semibold text-[#5A3F45]/90 mt-0.5">
                Simulated live data
              </span>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
