import React, { useState } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

interface CabinItem {
  cabin: string;
  passengers: number;
  revenueCr: number;
}

interface GlassDonutChartProps {
  data: CabinItem[];
}

const COLOR_MAP: Record<string, string> = {
  Economy: '#D71920',
  'Premium Economy': '#A30D2D',
  Business: '#64152B',
  'First Class': '#78716C',
};

export const GlassDonutChart: React.FC<GlassDonutChartProps> = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const totalPax = data.reduce((sum, item) => sum + item.passengers, 0);

  const activeItem = activeIndex !== null ? data[activeIndex] : null;
  const centerValue = activeItem
    ? `${((activeItem.passengers / Math.max(1, totalPax)) * 100).toFixed(1)}%`
    : `${(totalPax / 1e6).toFixed(2)}M`;
  const centerLabel = activeItem ? activeItem.cabin : 'Total Guests';

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="relative h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="passengers"
              nameKey="cabin"
              cx="50%"
              cy="50%"
              innerRadius="64%"
              outerRadius="88%"
              paddingAngle={3}
              cornerRadius={6}
              stroke="rgba(255,255,255,0.9)"
              strokeWidth={2}
              onMouseEnter={(_, idx) => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {data.map((entry, idx) => {
                const isDimmed = activeIndex !== null && activeIndex !== idx;
                return (
                  <Cell
                    key={entry.cabin}
                    fill={COLOR_MAP[entry.cabin] ?? '#C44D56'}
                    fillOpacity={isDimmed ? 0.4 : 1}
                    className="cursor-pointer transition-opacity duration-200"
                  />
                );
              })}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload as CabinItem;
                const share = totalPax > 0 ? ((d.passengers / totalPax) * 100).toFixed(1) : '0.0';
                return (
                  <div className="rounded-xl bg-white/95 backdrop-blur-md border border-[#A30D2D]/20 shadow-lg px-3 py-2 text-[12px]">
                    <p className="font-bold text-[#64152B]">{d.cabin}</p>
                    <p className="font-num text-[#78716C] mt-0.5">
                      {d.passengers.toLocaleString('en-IN')} ({share}%)
                    </p>
                    <p className="font-num text-[#A30D2D] font-semibold">
                      ₹{d.revenueCr.toLocaleString('en-IN')} Cr
                    </p>
                  </div>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <span className="font-num text-[26px] font-semibold text-[#64152B] leading-none tracking-tight">
            {centerValue}
          </span>
          <span className="text-[11.5px] font-medium text-[#78716C] mt-1.5">
            {centerLabel}
          </span>
        </div>
      </div>

      {/* Interactive category breakdown rows */}
      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#64152B]/10">
        {data.map((item, idx) => {
          const share = totalPax > 0 ? ((item.passengers / totalPax) * 100).toFixed(1) : '0.0';
          const isActive = activeIndex === idx;
          return (
            <button
              key={item.cabin}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              onClick={() => setActiveIndex(isActive ? null : idx)}
              className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-all cursor-pointer border ${
                isActive
                  ? 'bg-white/85 border-[#A30D2D]/25 shadow-sm'
                  : 'bg-white/35 border-transparent hover:bg-white/65'
              }`}
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: COLOR_MAP[item.cabin] ?? '#C44D56' }}
                />
                <span className="text-[11.5px] font-medium text-[#64152B] truncate">
                  {item.cabin}
                </span>
              </span>
              <span className="font-num text-[11.5px] font-semibold text-[#64152B] shrink-0">
                {share}%
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
