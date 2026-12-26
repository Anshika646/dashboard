import React from 'react';
import {
  BarChart3,
  CalendarCheck2,
  Home,
  Plane,
  Settings,
  Users,
  X,
} from 'lucide-react';

export type SidebarTab = 'Home' | 'Flights' | 'Bookings' | 'Analytics' | 'Customers' | 'Settings';

interface MiniSidebarProps {
  activeTab: SidebarTab;
  onSelectTab: (tab: SidebarTab) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const ITEMS: { key: SidebarTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'Home', label: 'Home', icon: Home },
  { key: 'Flights', label: 'Flights', icon: Plane },
  { key: 'Bookings', label: 'Bookings', icon: CalendarCheck2 },
  { key: 'Analytics', label: 'Analytics', icon: BarChart3 },
  { key: 'Customers', label: 'Customers', icon: Users },
  { key: 'Settings', label: 'Settings', icon: Settings },
];

export const MiniSidebar: React.FC<MiniSidebarProps> = ({
  activeTab,
  onSelectTab,
  mobileOpen,
  onCloseMobile,
}) => {
  const sidebarBody = (
    <div className="relative flex flex-col h-full overflow-hidden rounded-[26px] ai-sidebar-glass">
      {/* Brand mark */}
      <div className="relative z-10 px-5 pt-6 pb-5 flex items-center justify-between">
        <div className="flex flex-col items-center w-full">
          {/* Clean Air India-inspired crimson wing swoop */}
          <svg width="44" height="30" viewBox="0 0 44 30" fill="none" aria-hidden="true">
            <path
              d="M6 25C13 18 22 9 38 4C30 10 24 17 20 25C16 25 11 25 6 25Z"
              fill="#D71920"
            />
            <path
              d="M19 25C23 16 29 10 39 5C33 13 29 19 27 25H19Z"
              fill="#A30D2D"
              fillOpacity="0.88"
            />
          </svg>
          <span className="mt-1.5 text-[13.5px] font-bold tracking-[0.14em] text-[#B30D24] whitespace-nowrap">
            AIR INDIA
          </span>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close menu"
          className="lg:hidden absolute right-3 top-4 p-1.5 rounded-lg text-[#6E585D] hover:bg-[#D71920]/10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Minimal navigation */}
      <nav aria-label="Primary" className="relative z-10 px-3.5 space-y-1.5 flex-1">
        {ITEMS.map(({ key, label, icon: Icon }) => {
          const isActive = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                onSelectTab(key);
                onCloseMobile();
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-full text-[13px] transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'ai-red-pill font-semibold'
                  : 'text-[#5A3F45] font-medium hover:bg-white/60 hover:text-[#B30D24]'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#7B6167]'}`} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Subtle architectural Taj heritage silhouette echoing the reference */}
      <div aria-hidden="true" className="relative z-0 mt-auto pt-4 pointer-events-none select-none">
        <svg viewBox="0 0 200 105" className="w-full h-auto opacity-30" fill="none">
          <path
            d="M0 95 H200 M22 95 V50 L25 42 L28 50 V95 M172 95 V50 L175 42 L178 50 V95 M42 95 V64 H158 V95 M58 64 V54 H142 V64 M78 54 C78 30 92 22 100 14 C108 22 122 30 122 54 Z M100 6 V14 M50 64 C50 56 56 52 60 48 C64 52 70 56 70 64 M130 64 C130 56 136 52 140 48 C144 52 150 56 150 64 M91 95 V76 C91 70 109 70 109 76 V95"
            stroke="#B30D24"
            strokeWidth="1.2"
          />
          <path
            d="M78 54 C78 30 92 22 100 14 C108 22 122 30 122 54 Z"
            fill="url(#domeGrad)"
          />
          <rect x="42" y="64" width="116" height="31" fill="url(#domeGrad)" fillOpacity="0.65" />
          <defs>
            <linearGradient id="domeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D71920" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#D71920" stopOpacity="0.06" />
            </linearGradient>
          </defs>
        </svg>
        <p className="text-[11px] font-medium text-[#7B4C54]/75 text-center pb-3 -mt-2 px-3">
          Fly the Indian Way
        </p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-[186px] shrink-0 h-full">{sidebarBody}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex p-3">
          <div
            aria-hidden="true"
            onClick={onCloseMobile}
            className="absolute inset-0 bg-[#3B121C]/35 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 w-[230px] max-w-[80vw] h-full">{sidebarBody}</aside>
        </div>
      )}
    </>
  );
};
