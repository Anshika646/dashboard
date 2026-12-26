import React, { useMemo } from 'react';
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartOptions,
  type ScriptableContext,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { TrendingUp } from 'lucide-react';
import { Timeframe, TrendSeries } from '../data/flightDashboardData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

interface TravelTrendCardProps {
  trend: TrendSeries;
  timeframe: Timeframe;
  peakLabel: string;
  onChangeTimeframe: (tf: Timeframe) => void;
}

const TIMEFRAMES: Timeframe[] = ['7D', '30D', '1Y'];

export const TravelTrendCard: React.FC<TravelTrendCardProps> = ({
  trend,
  timeframe,
  peakLabel,
  onChangeTimeframe,
}) => {
  const data = useMemo(
    () => ({
      labels: trend.labels,
      datasets: [
        {
          label: 'Revenue',
          data: trend.values,
          borderColor: '#D71920',
          borderWidth: 2.8,
          tension: 0.44,
          fill: true,
          backgroundColor: (ctx: ScriptableContext<'line'>) => {
            const chart = ctx.chart;
            const { chartArea } = chart;
            if (!chartArea) return 'rgba(215, 25, 32, 0.16)';
            const gradient = chart.ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
            gradient.addColorStop(0, 'rgba(215, 25, 32, 0.34)');
            gradient.addColorStop(0.55, 'rgba(227, 30, 36, 0.14)');
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0.02)');
            return gradient;
          },
          pointBackgroundColor: '#D71920',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 2.2,
          pointRadius: (ctx: ScriptableContext<'line'>) =>
            ctx.dataIndex === trend.values.length - 1 ? 6 : 4,
          pointHoverRadius: 7,
        },
      ],
    }),
    [trend]
  );

  const options = useMemo<ChartOptions<'line'>>(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 650,
        easing: 'easeOutQuart',
      },
      interaction: {
        mode: 'index',
        intersect: false,
      },
      layout: {
        padding: { top: 28, right: 12, left: 2, bottom: 0 },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          titleColor: '#3B121C',
          bodyColor: '#B30D24',
          borderColor: 'rgba(215, 25, 32, 0.22)',
          borderWidth: 1,
          padding: 10,
          cornerRadius: 10,
          displayColors: false,
          callbacks: {
            label: (ctx) => `${trend.unitPrefix}${ctx.parsed.y}${trend.unitSuffix} revenue`,
          },
        },
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(130, 50, 62, 0.08)',
            drawTicks: false,
          },
          border: { display: false },
          ticks: {
            color: '#6E585D',
            font: { size: 11, family: 'Plus Jakarta Sans, sans-serif' },
            padding: 8,
          },
        },
        y: {
          min: 0,
          max: trend.yMax,
          grid: {
            color: 'rgba(130, 50, 62, 0.10)',
            drawTicks: false,
          },
          border: { display: false },
          ticks: {
            stepSize: trend.yStep,
            color: '#6E585D',
            font: { size: 11, family: 'Plus Jakarta Sans, sans-serif' },
            padding: 8,
            callback: (val) =>
              Number(val) === 0 ? '0' : `${trend.unitPrefix}${val}${trend.unitSuffix}`,
          },
        },
      },
    }),
    [trend]
  );

  return (
    <article className="ai-glass-card rounded-[28px] p-5 sm:p-6 flex flex-col h-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-[#D71920]/14 flex items-center justify-center shrink-0">
            <TrendingUp className="w-4 h-4 text-[#D71920]" />
          </span>
          <h2 className="text-[16px] font-bold text-[#220A10]">Travel Trend</h2>
        </div>

        {/* 7D / 30D / 1Y functional filter pills */}
        <div
          role="group"
          aria-label="Travel trend timeframe"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-white/46 border border-white/80 backdrop-blur-md"
        >
          {TIMEFRAMES.map((tf) => {
            const active = timeframe === tf;
            return (
              <button
                key={tf}
                type="button"
                onClick={() => onChangeTimeframe(tf)}
                aria-pressed={active}
                className={`px-3.5 py-1 rounded-full text-[12px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'ai-red-pill'
                    : 'text-[#4D3239] hover:bg-white/65'
                }`}
              >
                {tf}
              </button>
            );
          })}
        </div>
      </div>

      {/* Smooth Chart.js curved area/line chart with live endpoint badge */}
      <div className="relative flex-1 min-h-[260px] w-full">
        <div className="pointer-events-none absolute right-2 top-1 z-10 rounded-xl bg-white/86 backdrop-blur-md border border-white shadow-[0_10px_24px_-12px_rgba(130,32,48,0.32)] px-3 py-1 font-num text-[14px] font-bold text-[#220A10]">
          {peakLabel}
        </div>
        <Line data={data} options={options} />
      </div>
    </article>
  );
};
