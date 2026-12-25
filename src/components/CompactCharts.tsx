import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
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

const tooltipStyle: React.CSSProperties = {
  backgroundColor: 'rgba(255, 255, 255, 0.96)',
  border: '1px solid rgba(163, 13, 45, 0.25)',
  borderRadius: '10px',
  boxShadow: '0 12px 24px -10px rgba(100, 21, 43, 0.25)',
  color: DARK_BURGUNDY,
  fontSize: '11.5px',
};

export const CompactRevenueChart: React.FC<{
  years: number[];
  data: Record<string, string | number>[];
}> = ({ years, data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 6, right: 8, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="onePageRedFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={PRIMARY_RED} stopOpacity={0.18} />
            <stop offset="95%" stopColor={PRIMARY_RED} stopOpacity={0.01} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="rgba(120,113,108,0.14)" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="month" tick={{ fill: NEUTRAL_GREY, fontSize: 10 }} axisLine={{ stroke: LIGHT_GREY }} tickLine={false} />
        <YAxis tick={{ fill: NEUTRAL_GREY, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}`} />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(val: unknown, name: unknown) => [`₹${Number(val).toLocaleString('en-IN')} Cr`, String(name)]}
        />
        {years.map((yr, idx) => {
          const isLatest = idx === years.length - 1;
          const color = isLatest
            ? PRIMARY_RED
            : idx === 0 && years.length > 2
            ? NEUTRAL_GREY
            : DEEP_BURGUNDY;
          return (
            <Area
              key={yr}
              type="monotone"
              dataKey={String(yr)}
              stroke={color}
              strokeWidth={isLatest ? 2.4 : 1.6}
              fill={isLatest ? 'url(#onePageRedFill)' : 'none'}
              dot={false}
              activeDot={{ r: 4.5, fill: color, stroke: '#FFFFFF', strokeWidth: 2 }}
            />
          );
        })}
      </AreaChart>
    </ResponsiveContainer>
  );
};

export const CompactCabinDonut: React.FC<{
  data: { cabin: string; passengers: number }[];
}> = ({ data }) => {
  const totalPax = data.reduce((sum, item) => sum + item.passengers, 0);
  const colorMap: Record<string, string> = {
    Economy: PRIMARY_RED,
    'Premium Economy': DEEP_BURGUNDY,
    Business: DARK_BURGUNDY,
    'First Class': NEUTRAL_GREY,
  };

  return (
    <div className="flex flex-col h-full">
      <div className="relative flex-1 min-h-[168px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="passengers"
              nameKey="cabin"
              cx="50%"
              cy="50%"
              innerRadius="62%"
              outerRadius="88%"
              paddingAngle={2}
              stroke="#FFFFFF"
              strokeWidth={2}
            >
              {data.map((entry) => (
                <Cell key={entry.cabin} fill={colorMap[entry.cabin] ?? ROSE_RED} />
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
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-num text-[19px] font-semibold text-[#64152B] leading-none">
            {(totalPax / 1e6).toFixed(2)}M
          </span>
          <span className="text-[10px] text-[#78716C] mt-1">Guests</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2 pt-2.5 border-t border-[#64152B]/8">
        {data.map((item) => {
          const pct = totalPax > 0 ? ((item.passengers / totalPax) * 100).toFixed(0) : '0';
          return (
            <div key={item.cabin} className="flex items-center justify-between text-[11px] gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-[#78716C] truncate">
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: colorMap[item.cabin] ?? ROSE_RED }}
                />
                <span className="truncate">{item.cabin}</span>
              </span>
              <span className="font-num font-semibold text-[#64152B]">{pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const CompactTrafficChart: React.FC<{
  data: { month: string; Domestic: number; International: number }[];
}> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={data} margin={{ top: 6, right: 6, left: -16, bottom: 0 }}>
      <CartesianGrid stroke="rgba(120,113,108,0.14)" strokeDasharray="3 3" vertical={false} />
      <XAxis dataKey="month" tick={{ fill: NEUTRAL_GREY, fontSize: 10 }} axisLine={{ stroke: LIGHT_GREY }} tickLine={false} />
      <YAxis tick={{ fill: NEUTRAL_GREY, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}k`} />
      <Tooltip
        contentStyle={tooltipStyle}
        formatter={(val: unknown, name: unknown) => [`${Number(val).toLocaleString('en-IN')}k pax`, String(name)]}
      />
      <Bar dataKey="Domestic" stackId="t" fill={PRIMARY_RED} maxBarSize={18} />
      <Bar dataKey="International" stackId="t" fill={DEEP_BURGUNDY} radius={[4, 4, 0, 0]} maxBarSize={18} />
    </BarChart>
  </ResponsiveContainer>
);

export const CompactRoutesChart: React.FC<{
  data: { route: string; routeType: string; revenueCr: number }[];
}> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={data} layout="vertical" margin={{ top: 2, right: 16, left: 4, bottom: 0 }}>
      <CartesianGrid stroke="rgba(120,113,108,0.14)" strokeDasharray="3 3" horizontal={false} />
      <XAxis type="number" tick={{ fill: NEUTRAL_GREY, fontSize: 10 }} axisLine={{ stroke: LIGHT_GREY }} tickLine={false} tickFormatter={(v) => `₹${v}`} />
      <YAxis dataKey="route" type="category" width={64} tick={{ fill: DARK_BURGUNDY, fontSize: 10.5, fontWeight: 600 }} axisLine={false} tickLine={false} />
      <Tooltip
        contentStyle={tooltipStyle}
        formatter={(val: unknown) => [`₹${Number(val).toLocaleString('en-IN')} Cr`, 'Revenue']}
      />
      <Bar dataKey="revenueCr" radius={[0, 5, 5, 0]} barSize={14}>
        {data.map((entry) => (
          <Cell
            key={entry.route}
            fill={entry.routeType === 'International' ? PRIMARY_RED : DEEP_BURGUNDY}
          />
        ))}
      </Bar>
    </BarChart>
  </ResponsiveContainer>
);

export const CompactDelaysChart: React.FC<{
  data: { cause: string; incidents: number }[];
}> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={data} layout="vertical" margin={{ top: 2, right: 16, left: 0, bottom: 0 }}>
      <CartesianGrid stroke="rgba(120,113,108,0.14)" strokeDasharray="3 3" horizontal={false} />
      <XAxis type="number" tick={{ fill: NEUTRAL_GREY, fontSize: 10 }} axisLine={{ stroke: LIGHT_GREY }} tickLine={false} />
      <YAxis dataKey="cause" type="category" width={142} tick={{ fill: DARK_BURGUNDY, fontSize: 10 }} axisLine={false} tickLine={false} />
      <Tooltip
        contentStyle={tooltipStyle}
        formatter={(val: unknown) => [`${Number(val).toLocaleString('en-IN')} flights`, 'Delayed']}
      />
      <Bar dataKey="incidents" radius={[0, 5, 5, 0]} barSize={14}>
        {data.map((entry, idx) => (
          <Cell key={entry.cause} fill={RED_SHADES[idx % RED_SHADES.length]} />
        ))}
      </Bar>
    </BarChart>
  </ResponsiveContainer>
);

export const CompactSatisfactionChart: React.FC<{
  data: { category: string; score: number }[];
}> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={data} layout="vertical" margin={{ top: 2, right: 16, left: 0, bottom: 0 }}>
      <CartesianGrid stroke="rgba(120,113,108,0.14)" strokeDasharray="3 3" horizontal={false} />
      <XAxis type="number" domain={[0, 5]} tick={{ fill: NEUTRAL_GREY, fontSize: 10 }} axisLine={{ stroke: LIGHT_GREY }} tickLine={false} />
      <YAxis dataKey="category" type="category" width={132} tick={{ fill: DARK_BURGUNDY, fontSize: 10 }} axisLine={false} tickLine={false} />
      <Tooltip
        contentStyle={tooltipStyle}
        formatter={(val: unknown) => [`${Number(val).toFixed(2)} / 5.00`, 'Rating']}
      />
      <Bar dataKey="score" radius={[0, 5, 5, 0]} barSize={13}>
        {data.map((entry) => (
          <Cell
            key={entry.category}
            fill={entry.score >= 4.35 ? PRIMARY_RED : entry.score >= 4.15 ? DEEP_BURGUNDY : NEUTRAL_GREY}
          />
        ))}
      </Bar>
    </BarChart>
  </ResponsiveContainer>
);

export const CompactFleetScatter: React.FC<{
  data: { aircraft: string; otpPct: number; loadFactorPct: number; flights: number; fuelIndex: number }[];
}> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <ScatterChart margin={{ top: 8, right: 14, left: -14, bottom: 0 }}>
      <CartesianGrid stroke="rgba(120,113,108,0.14)" strokeDasharray="3 3" />
      <XAxis
        type="number"
        dataKey="loadFactorPct"
        domain={['dataMin - 2', 'dataMax + 2']}
        unit="%"
        tick={{ fill: NEUTRAL_GREY, fontSize: 10 }}
        axisLine={{ stroke: LIGHT_GREY }}
        tickLine={false}
      />
      <YAxis
        type="number"
        dataKey="otpPct"
        domain={['dataMin - 3', 'dataMax + 3']}
        unit="%"
        tick={{ fill: NEUTRAL_GREY, fontSize: 10 }}
        axisLine={false}
        tickLine={false}
      />
      <ZAxis type="number" dataKey="flights" range={[140, 580]} />
      <Tooltip
        cursor={{ strokeDasharray: '3 3', stroke: 'rgba(163,13,45,0.3)' }}
        content={({ active, payload }) => {
          if (!active || !payload?.length) return null;
          const d = payload[0].payload;
          return (
            <div style={tooltipStyle} className="px-2.5 py-2">
              <p className="font-bold text-[#64152B]">{d.aircraft}</p>
              <p className="font-num text-[10.5px] text-[#78716C]">OTP {d.otpPct}% · LF {d.loadFactorPct}%</p>
              <p className="font-num text-[10.5px] text-[#78716C]">{d.flights.toLocaleString('en-IN')} flights · Fuel {d.fuelIndex}</p>
            </div>
          );
        }}
      />
      <Scatter data={data}>
        {data.map((entry, idx) => (
          <Cell
            key={entry.aircraft}
            fill={RED_SHADES[idx % RED_SHADES.length]}
            fillOpacity={0.86}
            stroke="#FFFFFF"
            strokeWidth={1.8}
          />
        ))}
      </Scatter>
    </ScatterChart>
  </ResponsiveContainer>
);
