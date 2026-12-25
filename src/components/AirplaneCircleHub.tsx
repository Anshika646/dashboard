import React, { useState } from 'react';
import { KpiSummary } from '../data/airlineData';

interface AirplaneCircleHubProps {
  kpis: KpiSummary;
  routeLabel: string;
  yearsLabel: string;
}

type RingKey = 'otp' | 'load' | 'csat';

const AIRCRAFT_IMAGE = '/src/assets/images/air_india_hero_aircraft_1798225045221.jpg';

const RING_SIZE = 340;
const CENTER = RING_SIZE / 2;

function arcProps(radius: number, pct: number) {
  const clamped = Math.max(0, Math.min(100, pct));
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped / 100);
  return { circumference, offset };
}

export const AirplaneCircleHub: React.FC<AirplaneCircleHubProps> = ({
  kpis,
  routeLabel,
  yearsLabel,
}) => {
  const [activeRing, setActiveRing] = useState<RingKey>('otp');

  const rings: {
    key: RingKey;
    label: string;
    shortLabel: string;
    valueText: string;
    subText: string;
    pct: number;
    radius: number;
    strokeWidth: number;
    color: string;
  }[] = [
    {
      key: 'otp',
      label: 'On-Time Performance',
      shortLabel: 'On-Time',
      valueText: `${kpis.otpPct.toFixed(1)}%`,
      subText: 'Within 15 min arrival',
      pct: kpis.otpPct,
      radius: 152,
      strokeWidth: 11,
      color: '#D71920',
    },
    {
      key: 'load',
      label: 'Seat Load Factor',
      shortLabel: 'Load Factor',
      valueText: `${kpis.loadFactorPct.toFixed(1)}%`,
      subText: 'Average cabin occupancy',
      pct: kpis.loadFactorPct,
      radius: 134,
      strokeWidth: 9,
      color: '#A30D2D',
    },
    {
      key: 'csat',
      label: 'Customer Satisfaction',
      shortLabel: 'Satisfaction',
      valueText: `${kpis.csatScore.toFixed(2)} / 5`,
      subText: 'Weighted guest rating',
      pct: (kpis.csatScore / 5) * 100,
      radius: 118,
      strokeWidth: 8,
      color: '#64152B',
    },
  ];

  const focused = rings.find((r) => r.key === activeRing) ?? rings[0];

  // 36 subtle compass degree ticks around outer halo
  const ticks = Array.from({ length: 36 }, (_, i) => {
    const angle = (i * 10 * Math.PI) / 180;
    const major = i % 3 === 0;
    const rInner = major ? 161 : 163;
    const rOuter = 167;
    return {
      x1: CENTER + Math.cos(angle) * rInner,
      y1: CENTER + Math.sin(angle) * rInner,
      x2: CENTER + Math.cos(angle) * rOuter,
      y2: CENTER + Math.sin(angle) * rOuter,
      major,
    };
  });

  return (
    <section
      aria-label="Air India Airplane Performance Circle"
      className="glass-card rounded-[28px] p-5 flex flex-col items-center justify-between h-full relative overflow-hidden"
    >
      {/* Subtle warm radial glow behind the circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(215,25,32,0.08)_0%,rgba(255,255,255,0)_70%)]"
      />

      {/* Quiet center card kicker */}
      <div className="relative z-10 text-center">
        <p className="text-[11px] font-semibold text-[#78716C] tracking-[0.04em]">
          {routeLabel} Network · {yearsLabel}
        </p>
      </div>

      {/* Iconic Concentric Circle + Aircraft Centerpiece */}
      <div className="relative z-10 my-2 w-full max-w-[340px] aspect-square flex items-center justify-center">
        <svg
          viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
          className="w-full h-full overflow-visible"
          role="img"
          aria-label={`Performance rings: On-Time ${kpis.otpPct.toFixed(1)}%, Load Factor ${kpis.loadFactorPct.toFixed(1)}%, Customer Satisfaction ${kpis.csatScore.toFixed(2)} out of 5`}
        >
          {/* Compass ticks */}
          {ticks.map((t, idx) => (
            <line
              key={idx}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.major ? 'rgba(100,21,43,0.24)' : 'rgba(120,113,108,0.16)'}
              strokeWidth={t.major ? 1.5 : 1}
              strokeLinecap="round"
            />
          ))}

          {/* Concentric track + animated value arcs */}
          <g transform={`rotate(-90 ${CENTER} ${CENTER})`}>
            {rings.map((ring) => {
              const { circumference, offset } = arcProps(ring.radius, ring.pct);
              const isSelected = ring.key === activeRing;
              return (
                <g
                  key={ring.key}
                  className="cursor-pointer"
                  onMouseEnter={() => setActiveRing(ring.key)}
                  onClick={() => setActiveRing(ring.key)}
                >
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={ring.radius}
                    fill="none"
                    stroke="rgba(100, 21, 43, 0.08)"
                    strokeWidth={ring.strokeWidth}
                  />
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={ring.radius}
                    fill="none"
                    stroke={ring.color}
                    strokeWidth={isSelected ? ring.strokeWidth + 2 : ring.strokeWidth}
                    strokeOpacity={isSelected ? 1 : 0.72}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    style={{
                      transition:
                        'stroke-dashoffset 650ms cubic-bezier(0.16, 1, 0.3, 1), stroke-opacity 180ms ease, stroke-width 180ms ease',
                    }}
                  />
                </g>
              );
            })}
          </g>
        </svg>

        {/* Central Circular Aircraft Porthole */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-[60%] h-[60%] rounded-full overflow-hidden border-[3px] border-white shadow-[0_14px_30px_-14px_rgba(100,21,43,0.45)] bg-[#64152B]">
            <img
              src={AIRCRAFT_IMAGE}
              alt="Air India red and white widebody jet flying above clouds"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[74%_44%] scale-125"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#64152B]/90 via-[#64152B]/28 to-[#64152B]/10"
            />
            <div className="absolute inset-x-0 bottom-0 pb-4 pt-6 px-3 text-center">
              <p className="font-num text-[24px] sm:text-[26px] font-semibold text-white leading-none tracking-tight">
                {focused.valueText}
              </p>
              <p className="text-[11px] font-medium text-white/90 mt-1">
                {focused.shortLabel}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Ring Selector + Avg Ticket Price footer */}
      <div className="relative z-10 w-full space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {rings.map((ring) => {
            const isSelected = ring.key === activeRing;
            return (
              <button
                key={ring.key}
                type="button"
                onClick={() => setActiveRing(ring.key)}
                aria-pressed={isSelected}
                className={`rounded-xl px-2 py-2 text-center border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#A30D2D]/35 shadow-[0_8px_18px_-12px_rgba(163,13,45,0.35)]'
                    : 'bg-[#F7F3F2]/75 border-transparent hover:bg-white/80'
                }`}
              >
                <div className="flex items-center justify-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: ring.color }}
                  />
                  <span className="text-[10.5px] font-semibold text-[#78716C] whitespace-nowrap">
                    {ring.shortLabel}
                  </span>
                </div>
                <p className="font-num text-[13px] font-semibold text-[#64152B] mt-0.5 whitespace-nowrap">
                  {ring.valueText}
                </p>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#F7F3F2]/80 border border-[#64152B]/8 text-[12px]">
          <span className="font-medium text-[#78716C]">Average Ticket Price</span>
          <span className="font-num font-semibold text-[#64152B]">
            ₹{Math.round(kpis.avgTicketPrice).toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </section>
  );
};
