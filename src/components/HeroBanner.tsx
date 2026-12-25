import React from 'react';

interface HeroBannerProps {
  pageTitle: string;
  routeTypeLabel: string;
  yearsLabel: string;
  recordCount: number;
}

const HERO_IMAGE = '/src/assets/images/air_india_hero_aircraft_1798225045221.jpg';

export const HeroBanner: React.FC<HeroBannerProps> = ({
  pageTitle,
  routeTypeLabel,
  yearsLabel,
  recordCount,
}) => {
  return (
    <section
      aria-label="Air India Executive Overview Banner"
      className="relative overflow-hidden rounded-2xl min-h-[220px] md:min-h-[248px] flex items-end border border-white/70 shadow-[0_22px_48px_-24px_rgba(100,21,43,0.34)] bg-gradient-to-br from-[#64152B] via-[#A30D2D] to-[#D71920]"
    >
      <img
        src={HERO_IMAGE}
        alt="Air India red and white widebody aircraft flying above warm clouds"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#64152B]/90 via-[#A30D2D]/68 to-[#D71920]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#64152B]/55 via-transparent to-transparent"
      />

      <div className="relative z-10 w-full px-6 py-7 md:px-9 md:py-9">
        <div className="max-w-xl">
          <h1
            className="font-display text-4xl sm:text-5xl md:text-[56px] font-bold tracking-[0.14em] text-white leading-[1.02]"
            style={{ textWrap: 'balance' }}
          >
            AIR INDIA
          </h1>
          <p className="mt-2 text-base md:text-lg font-medium text-white/94 tracking-[0.015em]">
            Airline Performance &amp; Business Intelligence
          </p>
          <p className="mt-3 text-xs md:text-[13px] text-white/82 tracking-[0.015em]">
            {pageTitle}
            <span className="mx-2 opacity-60">·</span>
            {routeTypeLabel} Network
            <span className="mx-2 opacity-60">·</span>
            {yearsLabel}
            <span className="mx-2 opacity-60">·</span>
            Simulated Data ({recordCount.toLocaleString('en-IN')} rows)
          </p>
        </div>
      </div>
    </section>
  );
};
