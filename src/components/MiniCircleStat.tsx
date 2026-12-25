import React from 'react';

interface MiniCircleStatProps {
  label: string;
  value: string;
  note: string;
  pct: number;
  color: string;
}

export const MiniCircleStat: React.FC<MiniCircleStatProps> = ({
  label,
  value,
  note,
  pct,
  color,
}) => {
  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, pct));
  const offset = circumference * (1 - clamped / 100);

  return (
    <div className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0 border-b last:border-b-0 border-[#64152B]/8">
      <div className="min-w-0">
        <p className="text-[11.5px] font-semibold text-[#78716C]">{label}</p>
        <p className="font-num text-[21px] font-semibold text-[#64152B] leading-tight tracking-tight mt-0.5 whitespace-nowrap">
          {value}
        </p>
        <p className="text-[11px] text-[#78716C] mt-0.5 truncate">{note}</p>
      </div>

      <svg
        width="46"
        height="46"
        viewBox="0 0 46 46"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="23"
          cy="23"
          r={radius}
          fill="none"
          stroke="rgba(100, 21, 43, 0.09)"
          strokeWidth="4.5"
        />
        <circle
          cx="23"
          cy="23"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 23 23)"
          style={{
            transition: 'stroke-dashoffset 600ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </svg>
    </div>
  );
};
