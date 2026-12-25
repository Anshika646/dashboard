import React from 'react';
import { KpiSummary, formatInrCrores } from '../data/airlineData';

interface KpiStripProps {
  kpis: KpiSummary;
}

export const KpiStrip: React.FC<KpiStripProps> = ({ kpis }) => {
  const cards = [
    {
      label: 'Total Flights',
      value: kpis.totalFlights.toLocaleString('en-IN'),
      note: 'Scheduled departures',
    },
    {
      label: 'Total Passengers',
      value: `${(kpis.totalPassengers / 1e6).toFixed(2)}M`,
      note: `Load factor ${kpis.loadFactorPct.toFixed(1)}%`,
    },
    {
      label: 'Total Revenue',
      value: formatInrCrores(kpis.totalRevenueCr),
      note: 'Gross ticket revenue',
    },
    {
      label: 'Average Ticket Price',
      value: `₹${Math.round(kpis.avgTicketPrice).toLocaleString('en-IN')}`,
      note: 'Per passenger avg',
    },
    {
      label: 'On-Time Performance',
      value: `${kpis.otpPct.toFixed(1)}%`,
      note: 'Within 15 min arrival',
    },
    {
      label: 'Customer Satisfaction',
      value: `${kpis.csatScore.toFixed(2)} / 5`,
      note: 'Weighted guest rating',
    },
  ];

  return (
    <section aria-label="Key Performance Indicators" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
      {cards.map((card) => (
        <article
          key={card.label}
          className="glass-card glass-card-hover rounded-2xl px-3.5 py-4 flex flex-col justify-between min-h-[124px]"
        >
          <p className="text-[11.5px] font-semibold text-[#78716C] leading-snug">
            {card.label}
          </p>
          <p className="font-num text-[20px] 2xl:text-[22px] font-semibold text-[#64152B] mt-2 leading-tight tracking-tight whitespace-nowrap">
            {card.value}
          </p>
          <div>
            <div aria-hidden="true" className="accent-rule h-[3px] w-8 rounded-full mt-2.5 mb-2" />
            <p className="text-[11px] text-[#78716C] leading-snug">{card.note}</p>
          </div>
        </article>
      ))}
    </section>
  );
};
