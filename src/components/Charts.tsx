import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';

const PRIMARY_RED = '#D71920';
const DEEP_BURGUNDY = '#A30D2D';
const DARK_BURGUNDY = '#64152B';
const ROSE_RED = '#C44D56';
const SOFT_CRIMSON = '#E47A7E';
const NEUTRAL_GREY = '#78716C';
const LIGHT_GREY = '#E7E2E0';

const RED_SHADES = [PRIMARY_RED, DEEP_BURGUNDY, DARK_BURGUNDY, ROSE_RED, SOFT_CRIMSON, '#9E8E8D'];

interface ChartCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export const ChartCard: React.FC<ChartCardProps> = ({ title, subtitle, children }) => (
  <article className="glass-card rounded-2xl p-5 md:p-6 flex flex-col">
    <header className="mb-4">
      <h2 className="text-[15px] font-bold text-[#64152B] leading-snug">{title}</h2>
      <p className="text-[12px] text-[#78716C] mt-0.5">{subtitle}</p>
    </header>
    <div className="w-full flex-1 min-h-[280px]">{children}</div>
  </article>
);

const tooltipStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.96)',
  border: '1px solid rgba(163, 13, 45, 0.25)',
  borderRadius: '12px',
  boxShadow: '0 14px 28px -12px rgba(100, 21, 43, 0.25)',
  color: DARK_BURGUNDY,
  fontSize: '12px',
};

// Chart 1: Monthly Revenue Trend
export const MonthlyRevenueChart: React.FC<{
  years: number[];
  data: Record<string, string | number>[];
}> = ({ years, data }) => {
  const yearColors = [NEUTRAL_GREY, DEEP_BURGUNDY, PRIMARY_RED];
  return (
    <ChartCard
      title="Monthly Revenue Trend"
      subtitle="Gross passenger revenue in ₹ Crores across selected years"
    >
      <ResponsiveContainer width="100%" height={290}>
        <AreaChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="aiRedArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={PRIMARY_RED} stopOpacity={0.18} />
              <stop offset="95%" stopColor={PRIMARY_RED} stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(120,113,108,0.16)" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: NEUTRAL_GREY, fontSize: 11 }} axisLine={{ stroke: LIGHT_GREY }} tickLine={false} />
          <YAxis
            tick={{ fill: NEUTRAL_GREY, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `₹${v}`}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(val: unknown, name: unknown) => [`₹${Number(val).toLocaleString('en-IN')} Cr`, String(name)]}
          />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 11, color: NEUTRAL_GREY, paddingTop: 6 }} />
          {years.map((yr, idx) => {
            const isLatest = idx === years.length - 1;
            const color = yearColors[idx % yearColors.length];
            return (
              <Area
                key={yr}
                type="monotone"
                dataKey={String(yr)}
                stroke={color}
                strokeWidth={isLatest ? 2.8 : 1.9}
                fill={isLatest ? 'url(#aiRedArea)' : 'none'}
                dot={{ r: isLatest ? 3.5 : 2.5, fill: color, strokeWidth: 0 }}
                activeDot={{ r: 5.5, fill: color, stroke: '#FFFFFF', strokeWidth: 2 }}
              />
            );
          })}
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

// Chart 2: Passenger Traffic Trends
export const PassengerTrafficChart: React.FC<{
  data: { month: string; Domestic: number; International: number }[];
}> = ({ data }) => (
  <ChartCard
    title="Passenger Traffic Trends"
    subtitle="Domestic vs International volume in thousands of passengers"
  >
    <ResponsiveContainer width="100%" height={290}>
      <BarChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="rgba(120,113,108,0.16)" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="month" tick={{ fill: NEUTRAL_GREY, fontSize: 11 }} axisLine={{ stroke: LIGHT_GREY }} tickLine={false} />
        <YAxis tick={{ fill: NEUTRAL_GREY, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}k`} />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(val: unknown, name: unknown) => [`${Number(val).toLocaleString('en-IN')}k pax`, String(name)]}
        />
        <Legend iconType="square" wrapperStyle={{ fontSize: 11, color: NEUTRAL_GREY, paddingTop: 6 }} />
        <Bar dataKey="Domestic" stackId="pax" fill={PRIMARY_RED} radius={[0, 0, 0, 0]} maxBarSize={28} />
        <Bar dataKey="International" stackId="pax" fill={DEEP_BURGUNDY} radius={[6, 6, 0, 0]} maxBarSize={28} />
      </BarChart>
    </ResponsiveContainer>
  </ChartCard>
);

// Chart 3: Top Flight Routes
export const TopRoutesChart: React.FC<{
  data: { route: string; routeType: string; revenueCr: number; passengers: number }[];
}> = ({ data }) => (
  <ChartCard
    title="Top Flight Routes"
    subtitle="Highest revenue routes ranked in ₹ Crores (Red: International · Burgundy: Domestic)"
  >
    <ResponsiveContainer width="100%" height={290}>
      <BarChart data={data} layout="vertical" margin={{ top: 6, right: 24, left: 10, bottom: 0 }}>
        <CartesianGrid stroke="rgba(120,113,108,0.16)" strokeDasharray="3 3" horizontal={false} />
        <XAxis type="number" tick={{ fill: NEUTRAL_GREY, fontSize: 11 }} axisLine={{ stroke: LIGHT_GREY }} tickLine={false} tickFormatter={(v) => `₹${v}`} />
        <YAxis dataKey="route" type="category" width={72} tick={{ fill: DARK_BURGUNDY, fontSize: 11, fontWeight: 600 }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(val: unknown) => [`₹${Number(val).toLocaleString('en-IN')} Cr`, 'Revenue']}
        />
        <Bar dataKey="revenueCr" radius={[0, 6, 6, 0]} barSize={18}>
          {data.map((entry) => (
            <Cell
              key={entry.route}
              fill={entry.routeType === 'International' ? PRIMARY_RED : DEEP_BURGUNDY}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </ChartCard>
);

// Chart 4: Passenger Class Distribution
export const CabinDistributionChart: React.FC<{
  data: { cabin: string; passengers: number; revenueCr: number }[];
}> = ({ data }) => {
  const totalPax = data.reduce((acc, r) => acc + r.passengers, 0);
  const cabinColor: Record<string, string> = {
    Economy: PRIMARY_RED,
    'Premium Economy': DEEP_BURGUNDY,
    Business: DARK_BURGUNDY,
    'First Class': NEUTRAL_GREY,
  };

  return (
    <ChartCard
      title="Passenger Class Distribution"
      subtitle="Share of total guests across cabin tiers"
    >
      <div className="relative h-[290px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="passengers"
              nameKey="cabin"
              cx="50%"
              cy="48%"
              innerRadius={70}
              outerRadius={104}
              paddingAngle={2}
              stroke="#FFFFFF"
              strokeWidth={2}
            >
              {data.map((entry) => (
                <Cell key={entry.cabin} fill={cabinColor[entry.cabin] ?? ROSE_RED} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(val: unknown, name: unknown) => {
                const n = Number(val);
                const pct = totalPax > 0 ? ((n / totalPax) * 100).toFixed(1) : '0.0';
                return [`${n.toLocaleString('en-IN')} (${pct}%)`, String(name)];
              }}
            />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 11, color: NEUTRAL_GREY }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-7">
          <span className="font-num text-xl font-semibold text-[#64152B]">
            {(totalPax / 1e6).toFixed(2)}M
          </span>
          <span className="text-[11px] text-[#78716C]">Passengers</span>
        </div>
      </div>
    </ChartCard>
  );
};

// Chart 5: Flight Delay Analysis
export const DelayAnalysisChart: React.FC<{
  data: { cause: string; incidents: number }[];
}> = ({ data }) => (
  <ChartCard
    title="Flight Delay Analysis"
    subtitle="Delayed departures grouped by primary root cause"
  >
    <ResponsiveContainer width="100%" height={290}>
      <BarChart data={data} layout="vertical" margin={{ top: 6, right: 24, left: 10, bottom: 0 }}>
        <CartesianGrid stroke="rgba(120,113,108,0.16)" strokeDasharray="3 3" horizontal={false} />
        <XAxis type="number" tick={{ fill: NEUTRAL_GREY, fontSize: 11 }} axisLine={{ stroke: LIGHT_GREY }} tickLine={false} />
        <YAxis dataKey="cause" type="category" width={156} tick={{ fill: DARK_BURGUNDY, fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(val: unknown) => [`${Number(val).toLocaleString('en-IN')} flights`, 'Delayed']}
        />
        <Bar dataKey="incidents" radius={[0, 6, 6, 0]} barSize={20}>
          {data.map((entry, idx) => (
            <Cell key={entry.cause} fill={RED_SHADES[idx % RED_SHADES.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </ChartCard>
);

// Chart 6: Aircraft Performance
export const AircraftPerformanceChart: React.FC<{
  data: { aircraft: string; otpPct: number; loadFactorPct: number; flights: number; fuelIndex: number }[];
}> = ({ data }) => (
  <ChartCard
    title="Aircraft Performance"
    subtitle="Load Factor (%) vs On-Time Performance (%) — bubble size represents flight volume"
  >
    <ResponsiveContainer width="100%" height={290}>
      <ScatterChart margin={{ top: 14, right: 24, left: 4, bottom: 8 }}>
        <CartesianGrid stroke="rgba(120,113,108,0.16)" strokeDasharray="3 3" />
        <XAxis
          type="number"
          dataKey="loadFactorPct"
          name="Load Factor"
          domain={['dataMin - 2', 'dataMax + 2']}
          unit="%"
          tick={{ fill: NEUTRAL_GREY, fontSize: 11 }}
          axisLine={{ stroke: LIGHT_GREY }}
          tickLine={false}
        />
        <YAxis
          type="number"
          dataKey="otpPct"
          name="On-Time Performance"
          domain={['dataMin - 3', 'dataMax + 3']}
          unit="%"
          tick={{ fill: NEUTRAL_GREY, fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <ZAxis type="number" dataKey="flights" range={[240, 1200]} name="Flights" />
        <Tooltip
          cursor={{ strokeDasharray: '3 3', stroke: 'rgba(163,13,45,0.3)' }}
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload;
            return (
              <div style={tooltipStyle} className="px-3 py-2.5">
                <p className="font-bold text-[#64152B] mb-1">{d.aircraft}</p>
                <p className="font-num text-[11px] text-[#78716C]">Load Factor: <strong className="text-[#64152B]">{d.loadFactorPct}%</strong></p>
                <p className="font-num text-[11px] text-[#78716C]">On-Time Perf: <strong className="text-[#64152B]">{d.otpPct}%</strong></p>
                <p className="font-num text-[11px] text-[#78716C]">Flights: <strong className="text-[#64152B]">{d.flights.toLocaleString('en-IN')}</strong></p>
                <p className="font-num text-[11px] text-[#78716C]">Fuel Index: <strong className="text-[#64152B]">{d.fuelIndex}/100</strong></p>
              </div>
            );
          }}
        />
        <Scatter data={data} name="Fleet">
          {data.map((entry, idx) => (
            <Cell
              key={entry.aircraft}
              fill={RED_SHADES[idx % RED_SHADES.length]}
              fillOpacity={0.86}
              stroke="#FFFFFF"
              strokeWidth={2}
            />
          ))}
        </Scatter>
      </ScatterChart>
    </ResponsiveContainer>
    <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2 pt-2 border-t border-[#64152B]/8 text-[11px] text-[#78716C]">
      {data.map((entry, idx) => (
        <span key={entry.aircraft} className="inline-flex items-center gap-1.5 font-num">
          <span
            aria-hidden="true"
            className="inline-block w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: RED_SHADES[idx % RED_SHADES.length] }}
          />
          {entry.aircraft}
        </span>
      ))}
    </div>
  </ChartCard>
);

// Chart 7: Customer Satisfaction
export const CustomerSatisfactionChart: React.FC<{
  data: { category: string; score: number }[];
}> = ({ data }) => (
  <ChartCard
    title="Customer Satisfaction"
    subtitle="Average guest rating out of 5.0 across service touchpoints"
  >
    <ResponsiveContainer width="100%" height={290}>
      <BarChart data={data} layout="vertical" margin={{ top: 6, right: 28, left: 10, bottom: 0 }}>
        <CartesianGrid stroke="rgba(120,113,108,0.16)" strokeDasharray="3 3" horizontal={false} />
        <XAxis type="number" domain={[0, 5]} tick={{ fill: NEUTRAL_GREY, fontSize: 11 }} axisLine={{ stroke: LIGHT_GREY }} tickLine={false} />
        <YAxis dataKey="category" type="category" width={138} tick={{ fill: DARK_BURGUNDY, fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(val: unknown) => [`${Number(val).toFixed(2)} / 5.00`, 'Score']}
        />
        <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={20}>
          {data.map((entry) => (
            <Cell
              key={entry.category}
              fill={
                entry.score >= 4.35
                  ? PRIMARY_RED
                  : entry.score >= 4.15
                  ? DEEP_BURGUNDY
                  : NEUTRAL_GREY
              }
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </ChartCard>
);
