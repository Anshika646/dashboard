import React from 'react';

interface KpiCardProps {
  label: string;
  value: string;
  delta: string;
  icon: React.ComponentType<{ className?: string }>;
  sparkPath: string;
  tickKey?: number;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  delta,
  icon: Icon,
  sparkPath,
  tickKey = 0,
}) => {
  const gradId = `kpiWaveFill-${label.replace(/\s+/g, '')}`;
  return (
    <article className="relative overflow-hidden ai-glass-card ai-glass-card-hover rounded-[24px] px-4 py-3.5 flex items-center gap-3.5 min-h-[98px]">
      {/* Subtle circular glass icon badge matching reference */}
      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FDE7E8]/90 to-[#F5CFD2]/75 border border-white/90 flex items-center justify-center shrink-0 shadow-[0_8px_18px_-8px_rgba(215,25,32,0.42)] backdrop-blur-md">
        <Icon className="w-5 h-5 text-[#D71920]" />
      </div>

      <div className="relative z-10 min-w-0 flex-1">
        <p className="text-[12px] font-semibold text-[#5A3F45] leading-tight truncate">{label}</p>
        <div className="flex items-baseline justify-between gap-2 mt-1">
          <p
            key={tickKey}
            className={`font-num text-[25px] xl:text-[27px] font-bold text-[#220A10] leading-none tracking-tight whitespace-nowrap ${
              tickKey > 0 ? 'ai-tick-flash' : ''
            }`}
          >
            {value}
          </p>
          <span className="font-num text-[11.5px] font-bold text-[#A30D2D] whitespace-nowrap shrink-0">
            ▲ {delta}
          </span>
        </div>
      </div>

      {/* Whisper-soft crimson mini wave along bottom matching reference cards */}
      <svg
        viewBox="0 0 220 34"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[28px] w-full opacity-65"
      >
        <path d={sparkPath} fill="none" stroke="#E05259" strokeWidth="1.6" strokeLinecap="round" />
        <path d={`${sparkPath} L220 34 L0 34 Z`} fill={`url(#${gradId})`} />
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D71920" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#D71920" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </article>
  );
};
