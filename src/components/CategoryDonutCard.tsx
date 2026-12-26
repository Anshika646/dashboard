import React, { useMemo, useState } from 'react';
import {
  ArcElement,
  Chart as ChartJS,
  Tooltip,
  type ChartEvent,
  type ActiveElement,
  type ChartOptions,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { ArrowRight, PieChart as PieIcon } from 'lucide-react';
import { CategorySlice, FlightCategoryKey } from '../data/flightDashboardData';

ChartJS.register(ArcElement, Tooltip);

interface CategoryDonutCardProps {
  categories: CategorySlice[];
  activeInAir: number;
  selectedCategory: FlightCategoryKey | null;
  onSelectCategory: (cat: FlightCategoryKey | null) => void;
}

export const CategoryDonutCard: React.FC<CategoryDonutCardProps> = ({
  categories,
  activeInAir,
  selectedCategory,
  onSelectCategory,
}) => {
  const [hoveredKey, setHoveredKey] = useState<FlightCategoryKey | null>(null);

  const focusedKey = hoveredKey ?? selectedCategory;
  const focusedSlice = useMemo(
    () => categories.find((c) => c.key === focusedKey) ?? null,
    [categories, focusedKey]
  );

  const data = useMemo(
    () => ({
      labels: categories.map((c) => c.key),
      datasets: [
        {
          data: categories.map((c) => c.pct),
          backgroundColor: categories.map((c) => c.color),
          hoverBackgroundColor: categories.map((c) => c.color),
          borderColor: 'rgba(255, 255, 255, 0.90)',
          borderWidth: 3.5,
          hoverOffset: 10,
          offset: categories.map((c) => (selectedCategory === c.key ? 10 : 0)),
        },
      ],
    }),
    [categories, selectedCategory]
  );

  const options = useMemo<ChartOptions<'doughnut'>>(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '55%',
      rotation: -18,
      animation: {
        animateRotate: true,
        animateScale: true,
        duration: 700,
        easing: 'easeOutQuart',
      },
      onHover: (_event: ChartEvent, elements: ActiveElement[]) => {
        if (elements.length > 0) {
          const idx = elements[0].index;
          setHoveredKey(categories[idx]?.key ?? null);
        } else {
          setHoveredKey(null);
        }
      },
      onClick: (_event: ChartEvent, elements: ActiveElement[]) => {
        if (elements.length > 0) {
          const idx = elements[0].index;
          const clicked = categories[idx]?.key;
          if (clicked) {
            onSelectCategory(selectedCategory === clicked ? null : clicked);
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          titleColor: '#3B121C',
          bodyColor: '#5A3F45',
          borderColor: 'rgba(215, 25, 32, 0.25)',
          borderWidth: 1,
          padding: 12,
          cornerRadius: 12,
          displayColors: true,
          callbacks: {
            label: (ctx) => {
              const slice = categories[ctx.dataIndex];
              if (!slice) return '';
              return ` ${slice.pct}% · ${slice.flights.toLocaleString('en-IN')} flights · ${slice.revenue}`;
            },
          },
        },
      },
    }),
    [categories, selectedCategory, onSelectCategory]
  );

  return (
    <article className="ai-glass-card rounded-[28px] p-5 sm:p-6 flex flex-col justify-between h-full">
      {/* Header matching reference */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-7 h-7 rounded-full bg-[#D71920]/14 flex items-center justify-center shrink-0">
            <PieIcon className="w-4 h-4 text-[#D71920]" />
          </span>
          <h2 className="text-[16px] font-bold text-[#220A10]">
            Flight Category Distribution
          </h2>
        </div>

        <button
          type="button"
          onClick={() =>
            onSelectCategory(selectedCategory ? null : categories[0]?.key ?? 'Domestic')
          }
          className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#4D3239] hover:text-[#D71920] bg-white/50 hover:bg-white/80 px-3 py-1.5 rounded-full border border-white/80 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {selectedCategory ? 'Show All' : 'View Details'}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* MONUMENTAL Big Circle Chart.js Donut with frosted glass core + side percentages */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-5 xl:gap-7 my-auto py-2">
        <div
          data-testid="big-circle-chart"
          className="relative w-[276px] h-[276px] sm:w-[300px] sm:h-[300px] xl:w-[344px] xl:h-[344px] p-3.5 rounded-full ai-glass-ring-shell shrink-0 flex items-center justify-center"
        >
          {/* Delicate rotating orbital compass ring around the glass circle */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 360"
            className="pointer-events-none absolute inset-0 w-full h-full ai-orbit-ring opacity-60"
          >
            <circle
              cx="180"
              cy="180"
              r="173"
              fill="none"
              stroke="rgba(179,13,36,0.22)"
              strokeWidth="1"
              strokeDasharray="4 10"
            />
            <circle cx="180" cy="7" r="3.5" fill="#D71920" fillOpacity="0.65" />
            <circle cx="353" cy="180" r="2.5" fill="#A30D2D" fillOpacity="0.45" />
          </svg>

          <div className="relative w-full h-full z-10">
            <Doughnut data={data} options={options} />

            {/* Sculptural translucent glass inner disc */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="w-[50%] h-[50%] rounded-full ai-glass-orb flex flex-col items-center justify-center text-center px-3">
                <span className="font-num text-[34px] xl:text-[44px] font-bold text-[#220A10] leading-none tracking-tight">
                  {focusedSlice ? `${focusedSlice.pct}%` : '100%'}
                </span>
                <span className="text-[13px] xl:text-[14px] font-semibold text-[#5A3F45] mt-1">
                  {focusedSlice ? focusedSlice.key : 'Total'}
                </span>
                <span className="font-num text-[10.5px] font-semibold text-[#A30D2D] mt-1 whitespace-nowrap">
                  {focusedSlice
                    ? `${focusedSlice.onTimePct}% on-time`
                    : `${activeInAir} in air`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Crisp glass legend rows beside the huge circle */}
        <div className="w-full sm:w-auto sm:min-w-[172px] space-y-2.5">
          {categories.map((slice) => {
            const isActive = selectedCategory === slice.key || hoveredKey === slice.key;
            return (
              <button
                key={slice.key}
                type="button"
                onMouseEnter={() => setHoveredKey(slice.key)}
                onMouseLeave={() => setHoveredKey(null)}
                onClick={() => onSelectCategory(selectedCategory === slice.key ? null : slice.key)}
                aria-pressed={selectedCategory === slice.key}
                className={`w-full flex items-center justify-between gap-4 px-3.5 py-2.5 rounded-2xl transition-all cursor-pointer border backdrop-blur-md ${
                  isActive
                    ? 'bg-white/75 border-[#D71920]/30 shadow-[0_10px_22px_-12px_rgba(163,13,45,0.38)]'
                    : 'bg-white/32 border-white/60 hover:bg-white/58'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-3.5 h-3.5 rounded-full shrink-0 border border-[#64152B]/15 shadow-xs"
                    style={{ backgroundColor: slice.color }}
                  />
                  <span className="text-[13.5px] font-semibold text-[#2E0E17]">
                    {slice.key}
                  </span>
                </span>
                <span className="font-num text-[15px] font-bold text-[#220A10]">
                  {slice.pct}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Inline category detail strip shown when user clicks a segment or View Details */}
      <div
        className={`rounded-2xl px-4 py-2.5 border backdrop-blur-md transition-all ${
          selectedCategory
            ? 'bg-white/62 border-[#D71920]/22'
            : 'bg-white/28 border-white/65'
        }`}
      >
        {selectedCategory && focusedSlice ? (
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[12px]">
            <span className="font-bold text-[#A30D2D]">{focusedSlice.key} Details</span>
            <span className="font-num text-[#2E0E17]">
              <strong>{focusedSlice.flights.toLocaleString('en-IN')}</strong> flights
            </span>
            <span className="font-num text-[#2E0E17]">
              <strong>{focusedSlice.bookings}</strong> bookings
            </span>
            <span className="font-num text-[#2E0E17]">
              <strong>{focusedSlice.passengers}</strong> pax
            </span>
            <span className="font-num text-[#2E0E17]">
              <strong>{focusedSlice.onTimePct}%</strong> OTP
            </span>
          </div>
        ) : (
          <p className="text-[12px] text-[#5A3F45] text-center">
            Click any red, pink, or cream segment to inspect live category performance.
          </p>
        )}
      </div>
    </article>
  );
};
