import React from 'react';

/**
 * Subtle decorative airplane gliding gracefully along a curved flight arc
 * across the top atmosphere of the glassmorphism dashboard.
 */
export const FlyingPlane: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 h-[120px] overflow-hidden z-20"
    >
      {/* Delicate curved flight trail SVG */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-full opacity-45"
      >
        <path
          id="flight-arc-path"
          d="M -60 92 Q 420 14, 880 62 T 1500 22"
          fill="none"
          stroke="url(#trail-gradient)"
          strokeWidth="1.2"
          strokeDasharray="4 7"
        />
        <defs>
          <linearGradient id="trail-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D71920" stopOpacity="0" />
            <stop offset="30%" stopColor="#A30D2D" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#D71920" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#A30D2D" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Smoothly gliding minimalist airplane */}
      <div className="ai-plane-flight">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          className="text-[#A30D2D] drop-shadow-[0_6px_12px_rgba(163,13,45,0.22)]"
        >
          <path
            d="M21.5 11.4c-.1-.5-.6-.9-1.2-.9l-5.7.1-4.8-6.4c-.3-.4-.8-.6-1.3-.5L7.1 4c-.3.1-.5.4-.4.8l2.5 5.8-4.5.1-2-2.2c-.2-.2-.5-.3-.8-.2l-.9.2c-.3.1-.5.4-.4.7l1.3 3.4-1.3 3.4c-.1.3.1.6.4.7l.9.2c.3.1.6 0 .8-.2l2-2.2 4.5.1-2.5 5.8c-.1.4.1.7.4.8l1.4.3c.5.1 1-.1 1.3-.5l4.8-6.4 5.7.1c.6 0 1.1-.4 1.2-.9.1-.4.1-.9 0-1.3Z"
            fill="currentColor"
          />
        </svg>
        <span className="ai-plane-contrail" />
      </div>
    </div>
  );
};
